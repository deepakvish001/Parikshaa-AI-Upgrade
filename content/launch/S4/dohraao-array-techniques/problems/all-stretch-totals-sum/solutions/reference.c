#include <stdio.h>

#define MOD 1000000007LL

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Day i (0-based) lies in (i + 1) * (n - i) stretches. Keep every product below 2^63 by
       reducing both factors mod MOD first; a negative amount is shifted into 0..MOD - 1. */
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        long long k = (long long)(i + 1) * (n - i) % MOD;
        long long v = (x % MOD + MOD) % MOD;
        total = (total + v * k) % MOD;
    }
    printf("%lld\n", total);
    return 0;
}
