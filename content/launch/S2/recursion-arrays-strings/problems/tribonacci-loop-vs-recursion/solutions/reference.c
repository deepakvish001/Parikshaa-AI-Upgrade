#include <stdio.h>

#define MOD 1000000007LL

long long trib_mod(int n) {
    /* The first three values are given: T(0) = 0, T(1) = 1, T(2) = 1. */
    if (n < 3) return (n == 0) ? 0 : 1;
    /* Keep only the last three values: a = T(i - 3), b = T(i - 2), c = T(i - 1). */
    long long a = 0, b = 1, c = 1;
    for (int i = 3; i <= n; i++) {
        long long nxt = (a + b + c) % MOD;
        /* Slide the window one place: the oldest value is no longer needed. */
        a = b;
        b = c;
        c = nxt;
    }
    return c;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", trib_mod(n));
    }
    return 0;
}
