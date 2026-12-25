#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353

static int power_mod(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return (int)r;
}

static void ntt(int* a, int n, int back) {
    int* w = (int*)malloc(sizeof(int) * (n / 2 + 1));
    for (int h = back ? 1 : n / 2; h >= 1 && h < n; h = back ? h * 2 : h / 2) {
        long long step = power_mod(3, back ? M - 1 - (M - 1) / (2 * h) : (M - 1) / (2 * h));
        w[0] = 1;
        for (int i = 1; i < h; i++) w[i] = w[i - 1] * step % M;
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (back) {
                    v = (long long)v * w[j] % M;
                    a[s + j + h] = (u - v + M) % M;
                } else {
                    a[s + j + h] = (long long)(u - v + M) * w[j] % M;
                }
                a[s + j] = (u + v) % M;
            }
    }
    if (back) {
        long long shrink = power_mod(n, M - 2);
        for (int i = 0; i < n; i++) a[i] = a[i] * shrink % M;
    }
    free(w);
}

/* the first count values of a, times the transformed hb, cyclic of length len */
static int* cyclic(const int* a, int count, const int* hb, int len) {
    int* r = (int*)calloc(len, sizeof(int));
    memcpy(r, a, sizeof(int) * (count < len ? count : len));
    ntt(r, len, 0);
    for (int i = 0; i < len; i++) r[i] = (long long)r[i] * hb[i] % M;
    ntt(r, len, 1);
    return r;
}

static int* transformed(const int* a, int count, int len) {
    int* r = (int*)calloc(len, sizeof(int));
    memcpy(r, a, sizeof(int) * (count < len ? count : len));
    ntt(r, len, 0);
    return r;
}

/* returns na + nb - 1 values (the block is longer) */
static int* multiply(const int* a, int na, const int* b, int nb) {
    int len = 1;
    while (len < na + nb - 1) len *= 2;
    int* hb = transformed(b, nb, len);
    int* r = cyclic(a, na, hb, len);
    free(hb);
    return r;
}
static int* series_inverse(const int* f, int nf, int n) {
    int* g = (int*)calloc(2 * n + 2, sizeof(int));
    g[0] = power_mod(f[0], M - 2);
    for (int m = 1; m < n; m *= 2) {
        int* hg = transformed(g, m, 2 * m);
        int* p = cyclic(f, nf, hg, 2 * m);
        memset(p, 0, sizeof(int) * m);
        int* e = cyclic(p, 2 * m, hg, 2 * m);
        for (int i = m; i < 2 * m; i++) g[i] = (M - e[i]) % M;
        free(hg);
        free(p);
        free(e);
    }
    return g;
}
/* g[m] is the number of all arrangements of m students; g[0] is 1. Writes the answers for 1..n into result. */
void two_gangs(int n, const int* g, int* result) {
    int* fact = (int*)calloc(n + 1, sizeof(int));
    int* ifact = (int*)calloc(n + 1, sizeof(int));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = (long long)fact[i - 1] * i % M;
    ifact[n] = power_mod(fact[n], M - 2);
    for (int i = n; i > 0; i--) ifact[i - 1] = (long long)ifact[i] * i % M;
    int* egf = (int*)calloc(n + 1, sizeof(int));
    int* slope = (int*)calloc(n, sizeof(int));
    int* single = (int*)calloc(n + 1, sizeof(int));
    egf[0] = 1;
    for (int m = 1; m <= n; m++) egf[m] = (long long)g[m] * ifact[m] % M;
    for (int m = 1; m <= n; m++) slope[m - 1] = (long long)m * egf[m] % M;
    int* inverse = series_inverse(egf, n + 1, n);
    int* ratio = multiply(slope, n, inverse, n);
    for (int m = 1; m <= n; m++) single[m] = (long long)ratio[m - 1] * ifact[m] % M * fact[m - 1] % M;
    int* square = multiply(single, n + 1, single, n + 1);
    long long half = (M + 1) / 2;
    for (int m = 1; m <= n; m++) result[m - 1] = square[m] * half % M * fact[m] % M;
    free(fact);
    free(ifact);
    free(egf);
    free(slope);
    free(single);
    free(inverse);
    free(ratio);
    free(square);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* g = (int*)calloc(n + 1, sizeof(int));
    int* r = (int*)calloc(n, sizeof(int));
    g[0] = 1;
    for (int i = 1; i <= n; i++) scanf("%d", &g[i]);
    two_gangs(n, g, r);
    for (int i = 0; i < n; i++) printf("%d%c", r[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
