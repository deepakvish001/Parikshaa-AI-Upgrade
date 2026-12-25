#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* Writes the m + 1 counts modulo 998244353 into res. */
void crew_counts(int m, int k, const int* free_days, const int* senior, int n, long long* res) {
    int size = 1 << m;
    int* all = (int*)calloc(size, sizeof(int));
    int* jun = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) {
        all[free_days[i]]++;
        if (!senior[i]) jun[free_days[i]]++;
    }
    for (int b = 0; b < m; b++)
        for (int s = 0; s < size; s++)
            if (!(s >> b & 1)) {
                all[s] += all[s | 1 << b];
                jun[s] += jun[s | 1 << b];
            }
    long long* choose = (long long*)calloc(n + 1, sizeof(long long));
    long long* inv = (long long*)calloc(n + 2, sizeof(long long));
    long long* g = (long long*)malloc(size * sizeof(long long));
    choose[k] = 1;
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = MOD - (MOD / i) * inv[MOD % i] % MOD;
    for (int c = k + 1; c <= n; c++) choose[c] = choose[c - 1] * c % MOD * inv[c - k] % MOD;
    for (int s = 0; s < size; s++) g[s] = (choose[all[s]] - choose[jun[s]] + MOD) % MOD;
    for (int b = 0; b < m; b++)
        for (int s = 0; s < size; s++)
            if (!(s >> b & 1)) g[s] = (g[s] - g[s | 1 << b] + MOD) % MOD;
    for (int d = 0; d <= m; d++) res[d] = 0;
    for (int days = 0; days < size; days++) {
        int d = __builtin_popcount(days);
        res[d] = (res[d] + g[days]) % MOD;
    }
    free(all);
    free(jun);
    free(choose);
    free(inv);
    free(g);
}

int main(void) {
    int m, n, k;
    if (scanf("%d %d %d", &m, &n, &k) != 3) return 0;
    int* free_days = (int*)malloc(n * sizeof(int));
    int* senior = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &free_days[i]);
    for (int i = 0; i < n; i++) scanf("%d", &senior[i]);
    long long res[20];
    crew_counts(m, k, free_days, senior, n, res);
    for (int d = 0; d <= m; d++) printf(d ? " %lld" : "%lld", res[d]);
    printf("\n");
    free(free_days);
    free(senior);
    return 0;
}
