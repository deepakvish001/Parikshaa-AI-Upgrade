#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 998244353;

static long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

/* Returns the expected number of glowing stretches modulo 998244353. */
long long glowing_stretches(int n, long long k, int m, const int* left, const int* right) {
    int* ends = (int*)calloc(n + 1, sizeof(int));
    for (int j = 0; j < m; j++) {
        ends[left[j] - 1]++;
        ends[right[j]]++;
    }
    long long share = power(m, MOD - 2);
    long long total = 0;
    for (int gap = 0; gap <= n; gap++) {
        long long same = power((1 - 2LL * ends[gap] * share % MOD + MOD) % MOD, k);
        total = (total + 1 - same + MOD) % MOD;
    }
    free(ends);
    return total * power(4, MOD - 2) % MOD;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int* left = (int*)calloc(m, sizeof(int));
    int* right = (int*)calloc(m, sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &left[j], &right[j]);
    printf("%lld\n", glowing_stretches(n, k, m, left, right));
    free(left);
    free(right);
    return 0;
}
