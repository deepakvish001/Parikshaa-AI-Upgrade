#include <stdio.h>

/* The largest q (coins of k) with an even, non-negative rest; -1 if there is none. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x, k;
        if (scanf("%lld %lld", &x, &k) != 2) return 0;
        long long q = x / k;
        if ((x - q * k) % 2 == 1) q--;
        long long rest = x - q * k;
        if (q < 0 || rest % 2 == 1) printf("-1\n");
        else printf("%lld\n", q + rest / 2);
    }
    return 0;
}
