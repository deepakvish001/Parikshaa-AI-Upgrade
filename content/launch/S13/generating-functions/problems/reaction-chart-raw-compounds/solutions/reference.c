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

/* Writes the numbers of charts with 1, 2, ..., n raw compounds to answer[0..n-1]. */
void count_charts(int n, long long c, long long* answer) {
    long long q = c + 1;
    size_t bytes = (n + 1) * sizeof(long long);
    long long *fact = (long long*)malloc(bytes), *back = (long long*)malloc(bytes);
    long long *weight = (long long*)malloc(bytes), *sign = (long long*)malloc(bytes);
    long long *start = (long long*)malloc(bytes), *turned = (long long*)malloc(bytes);
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    back[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    long long under = power(q, MOD - 2), step = 1;
    weight[0] = 1;
    for (int i = 0; i < n; i++) { /* weight[i] is 1 / q^(i(i-1)/2) */
        weight[i + 1] = weight[i] * step % MOD;
        step = step * under % MOD;
    }
    for (int i = 0; i <= n; i++) {
        sign[i] = i % 2 == 0 ? back[i] : MOD - back[i];
        start[i] = sign[i] * weight[i] % MOD;
    }
    long long* charts = inverse(start, n + 1);
    long long pairs = (long long)n * (n - 1) / 2;
    long long scale = fact[n] * power(q, pairs) % MOD;
    /* turned[n - i] / i!: pairs of a chart and i chosen compounds that are all raw */
    for (int i = 0; i <= n; i++) turned[n - i] = scale * weight[i] % MOD * charts[n - i] % MOD;
    long long* exact = multiply(turned, n + 1, sign, n + 1, n + 1);
    for (int r = 1; r <= n; r++) answer[r - 1] = exact[n - r] * back[r] % MOD;
    free(fact);
    free(back);
    free(weight);
    free(sign);
    free(start);
    free(turned);
    free(charts);
    free(exact);
}

int main(void) {
    int n;
    long long c;
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    long long* answer = (long long*)malloc(n * sizeof(long long));
    count_charts(n, c, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(answer);
    return 0;
}
