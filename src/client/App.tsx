import { RoutingController, AppRoute } from '@/components/routing';
import Home from '@/pages/home/index';
import Test from '@/pages/test/index';

const appRoutes: AppRoute[] = [
  { path: '/', element: <Home /> },
  { path: '/test', element: <Test /> },
];

export default function App() {
  return <RoutingController routes={appRoutes} />;
}