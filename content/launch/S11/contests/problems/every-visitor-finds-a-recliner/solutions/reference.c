#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_choices(int n, const int* p) {
    const long long MOD = 1000000007LL;
    static long long inverse[3001], share[3001], b[3001];
    long long factorial = 1;
    inverse[1] = 1;
    share[1] = 1;
    for (int i = 2; i <= n; i++) {
        factorial = factorial * i % MOD;
        inverse[i] = (MOD - (MOD / i) * inverse[MOD % i] % MOD) % MOD;
        share[i] = share[i - 1] * inverse[i] % MOD;
    }
    b[0] = 1;
    for (int k = 1; k <= n; k++) {
        long long u = (MOD - p[n - k] % MOD) % MOD;
        long long power = 1, part = 0;
        for (int m = 1; m <= k; m++) {
            power = power * u % MOD;
            part = (part + power * share[m] % MOD * b[k - m]) % MOD;
        }
        b[k] = (MOD - part) % MOD;
    }
    return b[n] * factorial % MOD;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%lld\n", count_choices(n, p));
    free(p);
    return 0;
}
