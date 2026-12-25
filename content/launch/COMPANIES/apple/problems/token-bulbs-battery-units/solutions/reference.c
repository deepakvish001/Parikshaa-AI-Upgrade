#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Battery units used when the board goes up t times from a. */
long long bulb_units(int bulbs, const int* cost, long long a, long long t) {
    long long total = 0;
    for (int i = 0; i < bulbs; i++) {
        long long flips = ((a + t) >> i) - (a >> i);
        total += flips * cost[i];
    }
    return total;
}

int main(void) {
    int bulbs, q, cost[64];
    if (scanf("%d %d", &bulbs, &q) != 2) return 0;
    for (int i = 0; i < bulbs; i++) scanf("%d", &cost[i]);
    while (q--) {
        long long a, t;
        scanf("%lld %lld", &a, &t);
        printf("%lld\n", bulb_units(bulbs, cost, a, t));
    }
    return 0;
}
