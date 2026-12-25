The hostel common shelf holds snack packets. The warden notes the **last good day** of each packet in a list, in shelf order.

**Write `static int sweep(List<Integer> shelf, int today)`.** It removes from `shelf` every packet whose last good day is **smaller than** `today`, keeps the others in their order, and returns how many it removed.

The program keeps using the very same list, so change `shelf` itself. It adds packets and calls `sweep` many times.
