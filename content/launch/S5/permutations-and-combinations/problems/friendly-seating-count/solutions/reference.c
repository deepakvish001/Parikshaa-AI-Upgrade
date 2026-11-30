#include <stdio.h>
#include <stdlib.h>

/* Seats 0..placed-1 are filled, friend `last` sits in seat placed-1 (-1: no one yet),
   used[i] tells who is seated. Returns how many ways there are to fill the other seats
   so that every two neighbours differ in height by at most d. */
long long count_seatings(const int *h, int n, int d, int *used, int last, int placed) {
    if (placed == n) return 1;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        if (last != -1 && abs(h[i] - h[last]) > d) continue; /* not friendly: cut here */
        used[i] = 1;
        total += count_seatings(h, n, d, used, i, placed + 1);
        used[i] = 0;
    }
    return total;
}

int main(void) {
    int n, d, h[16], used[16] = {0};
    if (scanf("%d %d", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", count_seatings(h, n, d, used, -1, 0));
    return 0;
}
