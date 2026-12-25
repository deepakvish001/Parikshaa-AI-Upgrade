#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long count_swaps(int n, int L) {
    static long long inverse[1000001], share[1000001];
    inverse[1] = 1;
    for (int i = 2; i <= n; i++) inverse[i] = MOD - (MOD / i) * inverse[MOD % i] % MOD;
    share[0] = 1;
    long long running = 0, factorial = 1;
    for (int m = 1; m <= n; m++) {
        if (m >= L) running = (running + share[m - L]) % MOD;
        share[m] = running * inverse[m] % MOD;
        factorial = factorial * m % MOD;
    }
    return share[n] * factorial % MOD;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    printf("%lld\n", count_swaps(n, L));
    return 0;
}
