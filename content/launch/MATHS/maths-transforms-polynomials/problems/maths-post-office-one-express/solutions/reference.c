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
static int* series_exp(const int* given, int n) {
    int len = 1;
    while (len < n) len *= 2;
    int* f = (int*)calloc(len, sizeof(int));
    memcpy(f, given, sizeof(int) * n);
    int* inv = (int*)calloc(len + 2, sizeof(int));
    inv[1] = 1;
    for (int i = 2; i <= len; i++) inv[i] = (long long)(M - M / i) * inv[M % i] % M;
    int* g = (int*)calloc(len + 1, sizeof(int));
    int* h = (int*)calloc(len + 1, sizeof(int));
    g[0] = 1;
    h[0] = 1;
    for (int m = 1; m < n; m *= 2) {
        int* hg = transformed(g, m, 2 * m);
        int* q = (int*)calloc(m, sizeof(int));
        int* d = (int*)calloc(m, sizeof(int));
        int* e = (int*)calloc(m, sizeof(int));
        for (int i = 1; i < m; i++) q[i - 1] = (long long)i * f[i] % M;
        int* s = cyclic(q, m - 1, hg, 2 * m);
        int* hh = transformed(h, m, 2 * m);
        for (int i = 0; i < m; i++) d[i] = (M - s[m - 1 + i]) % M;
        int* t = cyclic(d, m, hh, 2 * m);
        for (int k = 0; k < m; k++) e[k] = (f[m + k] - (long long)t[k] * inv[m + k] % M + M) % M;
        int* y = cyclic(e, m, hg, 2 * m);
        memcpy(g + m, y, sizeof(int) * m);
        if (2 * m < n) {
            int* p = cyclic(g, 2 * m, hh, 2 * m);
            memset(p, 0, sizeof(int) * m);
            int* z = cyclic(p, 2 * m, hh, 2 * m);
            for (int i = m; i < 2 * m; i++) h[i] = (M - z[i]) % M;
            free(p);
            free(z);
        }
        free(hg); free(q); free(d); free(e); free(s); free(hh); free(t); free(y);
    }
    free(f);
    free(inv);
    free(h);
    return g;
}
/* c[k] and e[k] are the ways for a bundle of k letters; place 0 is 0. Writes the counts for 1..n into result. */
void express_post(int n, const int* c, const int* e, int* result) {
    int* fact = (int*)calloc(n + 1, sizeof(int));
    int* ifact = (int*)calloc(n + 1, sizeof(int));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = (long long)fact[i - 1] * i % M;
    ifact[n] = power_mod(fact[n], M - 2);
    for (int i = n; i > 0; i--) ifact[i - 1] = (long long)ifact[i] * i % M;
    int* plain = (int*)calloc(n + 1, sizeof(int));
    int* fast = (int*)calloc(n + 1, sizeof(int));
    for (int k = 1; k <= n; k++) {
        plain[k] = (long long)c[k] * ifact[k] % M;
        fast[k] = (long long)e[k] * ifact[k] % M;
    }
    int* packed = series_exp(plain, n + 1);
    int* both = multiply(fast, n + 1, packed, n + 1);
    for (int m = 1; m <= n; m++) result[m - 1] = (long long)both[m] * fact[m] % M;
    free(fact);
    free(ifact);
    free(plain);
    free(fast);
    free(packed);
    free(both);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = (int*)calloc(n + 1, sizeof(int));
    int* e = (int*)calloc(n + 1, sizeof(int));
    int* r = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &c[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &e[i]);
    express_post(n, c, e, r);
    for (int i = 0; i < n; i++) printf("%d%c", r[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
