#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[5005], inv[5005], seen[5005];
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static long long choose(int a, int b) {
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

static long long signed_sum(int m, int n, int k) {
    if (seen[m] < 0) {
        long long total = 0;
        int low = k - (n - m) > 0 ? k - (n - m) : 0;
        for (int j = low; j <= m && j <= k; j++) {
            long long ways = choose(m, j) * choose(n - m, k - j) % MOD;
            total = (total + (j & 1 ? MOD - ways : ways)) % MOD;
        }
        seen[m] = total;
    }
    return seen[m];
}

/* Return the sum of the squared master codes of all teams, modulo 1000000007. */
long long total_squares(int n, int k, const int* v) {
    static int has[30], differ[30][30];
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    for (int i = 0; i <= n; i++) seen[i] = -1;
    for (int i = 0; i < n; i++)
        for (int p = 0; p < 30; p++) {
            int bp = v[i] >> p & 1;
            has[p] += bp;
            for (int q = 0; q < 30; q++) differ[p][q] += bp ^ (v[i] >> q & 1);
        }
    long long every = signed_sum(0, n, k), answer = 0;
    for (int p = 0; p < 30; p++)
        for (int q = 0; q < 30; q++) {
            long long both = (every - signed_sum(has[p], n, k) - signed_sum(has[q], n, k) + signed_sum(differ[p][q], n, k) + 2 * MOD) % MOD;
            answer = (answer + both * ((1LL << (p + q)) % MOD)) % MOD;
        }
    return answer * power(4, MOD - 2) % MOD;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", total_squares(n, k, v));
    free(v);
    return 0;
}
