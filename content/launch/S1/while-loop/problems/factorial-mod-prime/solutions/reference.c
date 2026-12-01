#include <stdio.h>

int main(void) {
    const long long MOD = 1000000007;
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long ans = 1;
    long long i = 1;
    /* ans stays below MOD, so ans * i stays below about 10^15: safe in 64 bits */
    while (i <= n) {
        ans = ans * i % MOD;
        i++;
    }
    printf("%lld\n", ans);
    return 0;
}
