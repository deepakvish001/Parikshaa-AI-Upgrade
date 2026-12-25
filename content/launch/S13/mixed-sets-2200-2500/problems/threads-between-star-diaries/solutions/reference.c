#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long a, long long e) {
    long long r = 1;
    for (a %= MOD; e; e >>= 1, a = a * a % MOD) {
        if (e & 1) r = r * a % MOD;
    }
    return r;
}

/* x[i * K + j]: pages of diary i that show star j. */
long long bindings(int n, int K, const int* x) {
    long long pages[10] = {0}, small[10][10] = {{0}}, result = 1;
    for (int i = 0; i < n * K; i++) pages[i % K] += x[i];
    for (int a = 0; a < K; a++) small[a][a] = 1;
    for (int i = 0; i + 1 < n; i++) {
        const int* row = x + i * K;
        long long lines = 0; /* all pairs of equal stars between diary i and any diary, itself too */
        for (int j = 0; j < K; j++) lines += row[j] * pages[j];
        if (lines == 0) return 0;
        result = result * lines % MOD;
        long long inverse = power(lines, MOD - 2);
        for (int a = 0; a < K; a++) {
            long long part = row[a] * inverse % MOD;
            for (int b = 0; b < K; b++) small[a][b] = (small[a][b] + (MOD - part) * row[b]) % MOD;
        }
    }
    for (int a = 0; a < K; a++) {
        int pivot = a;
        while (pivot < K && small[pivot][a] == 0) pivot++;
        if (pivot == K) return 0;
        if (pivot != a) {
            for (int b = 0; b < K; b++) {
                long long t = small[a][b];
                small[a][b] = small[pivot][b];
                small[pivot][b] = t;
            }
            result = (MOD - result) % MOD;
        }
        result = result * small[a][a] % MOD;
        long long inverse = power(small[a][a], MOD - 2);
        for (int r = a + 1; r < K; r++) {
            long long times = small[r][a] * inverse % MOD;
            for (int b = a; b < K; b++) small[r][b] = (small[r][b] + (MOD - times) * small[a][b]) % MOD;
        }
    }
    return result;
}

int main(void) {
    int n, K;
    if (scanf("%d %d", &n, &K) != 2) return 0;
    int* x = (int*)malloc(n * K * sizeof(int));
    for (int i = 0; i < n * K; i++) scanf("%d", &x[i]);
    printf("%lld\n", bindings(n, K, x));
    free(x);
    return 0;
}
