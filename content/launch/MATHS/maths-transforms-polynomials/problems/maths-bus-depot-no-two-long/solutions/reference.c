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
/* a[L] trips take L hours; a[0] is 0. Writes the counts for 1..n modulo 998244353 into result[0..n-1]. */
void timetables(int n, int t, const int* a, int* result) {
    int* shorter = (int*)calloc(n + 1, sizeof(int));
    int* later = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) (i <= t ? shorter : later)[i] = a[i];
    later[0] = 1;
    int* both = multiply(shorter, n + 1, later, n + 1);
    int* den = (int*)calloc(n + 1, sizeof(int));
    den[0] = 1;
    for (int i = 1; i <= n; i++) den[i] = (M - both[i]) % M;
    int* inverse = series_inverse(den, n + 1, n + 1);
    int* total = multiply(later, n + 1, inverse, n + 1);
    memcpy(result, total + 1, sizeof(int) * n);
    free(shorter);
    free(later);
    free(both);
    free(den);
    free(inverse);
    free(total);
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int* a = (int*)calloc(n + 1, sizeof(int));
    int* r = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    timetables(n, t, a, r);
    for (int i = 0; i < n; i++) printf("%d%c", r[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
