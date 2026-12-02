#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        if (k > n) {
            /* MEX = k needs the k different numbers 0..k - 1, but there are only n players. */
            puts("-1");
            continue;
        }
        for (long long i = 0; i < n; i++) {
            /* 0..k - 1 first, then k + 1 for everybody else. */
            long long v = i < k ? i : k + 1;
            printf(i + 1 < n ? "%lld " : "%lld\n", v);
        }
    }
    return 0;
}
