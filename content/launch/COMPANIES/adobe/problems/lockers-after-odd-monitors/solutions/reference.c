#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long root(long long x) {
    long long r = (long long)sqrtl((long double)x);
    while (r > 0 && r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r;
}
/* Returns how many lockers from low to high are open at the end. */
long long open_lockers(long long low, long long high) {
    long long a = root(high) + root(high / 2);
    long long b = root(low - 1) + root((low - 1) / 2);
    return a - b;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long low, high;
        if (scanf("%lld %lld", &low, &high) != 2) return 0;
        printf("%lld\n", open_lockers(low, high));
    }
    return 0;
}
