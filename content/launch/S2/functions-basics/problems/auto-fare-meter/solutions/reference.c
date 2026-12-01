#include <stdio.h>

long long fare(long long km) {
    long long cost;
    /* Slab 1: the first 2 km cost a flat 30. */
    if (km <= 2) {
        cost = 30;
    /* Slab 2: km 3 to 10 cost 15 each, on top of the 30. */
    } else if (km <= 10) {
        cost = 30 + (km - 2) * 15;
    /* Slab 3: the first 10 km cost 30 + 8 * 15 = 150, then 12 for each km after 10. */
    } else {
        cost = 30 + 8 * 15 + (km - 10) * 12;
    }
    return cost;
}

/* One test case: read one ride, print its fare. */
void solve(void) {
    long long km;
    if (scanf("%lld", &km) != 1) return;
    printf("%lld\n", fare(km));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        solve();
    }
    return 0;
}
