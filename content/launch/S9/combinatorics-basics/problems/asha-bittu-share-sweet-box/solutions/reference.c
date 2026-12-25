#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long share_ways(int n, const long long* c) {
    const long long MOD = 1000000007LL;
    long long every = 1, one = 1;
    for (int i = 0; i < n; i++) {
        long long x = c[i];
        every = every * ((x + 1) * (x + 2) / 2 % MOD) % MOD;
        one = one * ((x + 1) % MOD) % MOD;
    }
    return ((every - 2 * one + 1) % MOD + MOD) % MOD;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* c = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    printf("%lld\n", share_ways(n, c));
    free(c);
    return 0;
}
