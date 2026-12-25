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

/* The product of (1 + c * x) over shades[l..r), cut to keep terms; its length goes to *len. */
static long long* climbing(const long long* shades, int l, int r, int keep, int* len) {
    if (r - l <= 32) {
        long long* p = (long long*)calloc(r - l + 1, sizeof(long long));
        p[0] = 1;
        for (int i = l; i < r; i++)
            for (int j = i - l + 1; j > 0; j--) p[j] = (p[j] + shades[i] % MOD * p[j - 1]) % MOD;
        *len = r - l + 1 < keep ? r - l + 1 : keep;
        return p;
    }
    int mid = (l + r) / 2, na, nb;
    long long* a = climbing(shades, l, mid, keep, &na);
    long long* b = climbing(shades, mid, r, keep, &nb);
    *len = na + nb - 1 < keep ? na + nb - 1 : keep;
    long long* p = multiply(a, na, b, nb, *len);
    free(a);
    free(b);
    return p;
}

/* shades[i] is the number of shades of level i + 1. Returns the number of strands that do not break. */
long long count_strands(int n, int k, int m, const long long* shades) {
    int len;
    long long* climb = climbing(shades, 0, m, n + 1, &len);
    long long* series = (long long*)calloc(n + 1, sizeof(long long));
    for (int j = 0; j <= n; j++) {
        long long e = j < len ? climb[j] : 0;
        if (j % k > 1) e = 0;
        series[j] = j % k == 1 ? (MOD - e) % MOD : e;
    }
    long long* all = inverse(series, n + 1);
    long long answer = all[n];
    free(climb);
    free(series);
    free(all);
    return answer;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    long long* shades = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld", &shades[i]);
    printf("%lld\n", count_strands(n, k, m, shades));
    free(shades);
    return 0;
}
