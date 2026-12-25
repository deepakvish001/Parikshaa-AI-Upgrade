#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static void ntt(long long* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
            long long t = a[i];
            a[i] = a[j];
            a[j] = t;
        }
    }
    long long* root = (long long*)malloc((n / 2 + 1) * sizeof(long long));
    for (int len = 2; len <= n; len <<= 1) {
        int half = len / 2;
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        root[0] = 1;
        for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
        for (int s = 0; s < n; s += len)
            for (int i = 0; i < half; i++) {
                long long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
            }
    }
    free(root);
    if (back) {
        long long f = power(n, MOD - 2);
        for (int i = 0; i < n; i++) a[i] = a[i] * f % MOD;
    }
}

/* The first keep terms of a(x) * b(x), in a new array. */
static long long* multiply(const long long* a, int na, const long long* b, int nb, int keep) {
    int n = 1;
    while (n < na + nb - 1 || n < keep) n <<= 1;
    long long* x = (long long*)calloc(n, sizeof(long long));
    long long* y = (long long*)calloc(n, sizeof(long long));
    memcpy(x, a, na * sizeof(long long));
    memcpy(y, b, nb * sizeof(long long));
    ntt(x, n, 0);
    ntt(y, n, 0);
    for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % MOD;
    ntt(x, n, 1);
    free(y);
    return x;
}

/* 1 / a(x), the first n terms; the known part doubles each time. a has n terms. */
static long long* inverse(const long long* a, int n) {
    long long* out = (long long*)malloc(n * sizeof(long long));
    out[0] = power(a[0], MOD - 2);
    int have = 1;
    while (have < n) {
        int keep = 2 * have < n ? 2 * have : n;
        long long* fix = multiply(a, keep, out, have, keep);
        for (int i = have; i < keep; i++) fix[i] = (MOD - fix[i]) % MOD;
        long long* more = multiply(out, have, fix + have, keep - have, keep - have);
        memcpy(out + have, more, (keep - have) * sizeof(long long));
        free(fix);
        free(more);
        have = keep;
    }
    return out;
}

/* chains[i] is the number of chains of length i, chains[0] = 1.
   Writes the numbers of painted rings of length 1..n to rings[1..n]. */
void count_rings(int n, long long k, const long long* chains, long long* rings) {
    long long q = (k - 1) % MOD;
    long long* rest = inverse(chains, n + 1);
    long long* weight = (long long*)calloc(n + 1, sizeof(long long));
    long long* a = (long long*)calloc(n + 1, sizeof(long long));
    long long* b = (long long*)calloc(n + 1, sizeof(long long));
    a[0] = b[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long kinds = (MOD - rest[i]) % MOD;
        a[i] = (MOD - q * kinds % MOD) % MOD;
        b[i] = kinds;
        weight[i] = i * kinds % MOD;
    }
    long long* first = inverse(a, n + 1);
    long long* second = inverse(b, n + 1);
    for (int i = 0; i <= n; i++) first[i] = (first[i] - second[i] + MOD) * q % MOD;
    long long* all = multiply(weight, n + 1, first, n + 1, n + 1);
    for (int i = 1; i <= n; i++) rings[i] = all[i];
    free(rest);
    free(weight);
    free(a);
    free(b);
    free(first);
    free(second);
    free(all);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* chains = (long long*)malloc((n + 1) * sizeof(long long));
    long long* rings = (long long*)malloc((n + 1) * sizeof(long long));
    chains[0] = 1;
    for (int i = 1; i <= n; i++) scanf("%lld", &chains[i]);
    count_rings(n, k, chains, rings);
    for (int i = 1; i <= n; i++) printf("%lld%c", rings[i], i < n ? ' ' : '\n');
    free(chains);
    free(rings);
    return 0;
}
