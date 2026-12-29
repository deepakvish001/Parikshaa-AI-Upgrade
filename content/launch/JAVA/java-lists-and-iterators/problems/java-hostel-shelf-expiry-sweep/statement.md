Write `static int sweep(List<Integer> shelf, int today)`: remove from `shelf` every snack packet whose **last good day** is **smaller than** `today`, keep the others in order, and return how many you removed.

The program keeps using the very same list, so change `shelf` itself. It adds packets and calls `sweep` many times.
