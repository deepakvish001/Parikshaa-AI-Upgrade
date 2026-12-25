#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cubes(long long x) {
    long long half = x * (x + 1) / 2;
    return half * half;
}

/* Returns the sum of k*k*k for l <= k <= r where k is not a multiple of d. */
long long open_sweets(long long l, long long r, long long d) {
    long long high = cubes(r) - d * d * d * cubes(r / d);
    long long low = cubes(l - 1) - d * d * d * cubes((l - 1) / d);
    return high - low;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long l, r, d;
        if (scanf("%lld %lld %lld", &l, &r, &d) != 3) return 0;
        printf("%lld\n", open_sweets(l, r, d));
    }
    return 0;
}
