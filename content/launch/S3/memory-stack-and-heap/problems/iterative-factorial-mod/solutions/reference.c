#include <stdio.h>
#include <stdlib.h>

/* Precompute all factorials up to 10^6 once; the table is global, so it is not on the stack. */
static long long fact[1000001];

int main(void) {
    const long long MOD = 1000000007LL;
    fact[0] = 1;
    for (int i = 1; i <= 1000000; i++) fact[i] = fact[i - 1] * i % MOD;
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", fact[n]);
    }
    return 0;
}
