#include <stdio.h>

#define MOD 1000000007LL

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        /* n^k mod MOD by repeated squaring; n is reduced first because it can be 10^18. */
        long long base = n % MOD, e = k, ans = 1;
        while (e > 0) {
            if (e & 1) ans = ans * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        printf("%lld\n", ans);
    }
    return 0;
}
