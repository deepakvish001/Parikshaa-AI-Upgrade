#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the expected number of draws modulo 998244353. */
long long expected_draws(int n, const int* c) {
    const long long MOD = 998244353;
    int tickets = 0;
    for (int i = 0; i < n; i++) tickets += c[i];
    long long* f = (long long*)calloc(tickets + 1, sizeof(long long));
    long long* inv = (long long*)calloc(tickets + 2, sizeof(long long));
    f[0] = 1;
    inv[1] = 1;
    int top = 0;
    for (int i = 0; i < n; i++) {
        top += c[i];
        for (int s = top; s >= c[i]; s--) f[s] = (f[s] - f[s - c[i]] + MOD) % MOD;
    }
    for (int x = 2; x <= tickets + 1; x++) inv[x] = MOD - (MOD / x) * inv[MOD % x] % MOD;
    long long total = 0;
    for (int s = 1; s <= tickets; s++) total = (total - f[s] * inv[s + 1] % MOD + MOD) % MOD;
    free(f);
    free(inv);
    return total * (tickets + 1) % MOD;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", expected_draws(n, c));
    free(c);
    return 0;
}
