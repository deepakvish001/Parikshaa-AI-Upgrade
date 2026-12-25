#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353

static int power_mod(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return (int)r;
}

static void ntt(int* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
    }
    int* w = (int*)malloc((n / 2 + 1) * sizeof(int));
    for (int half = 1; half < n; half *= 2) {
        long long step = power_mod(3, (P - 1) / (2 * half));
        if (back) step = power_mod(step, P - 2);
        w[0] = 1;
        for (int i = 1; i < half; i++) w[i] = (int)(w[i - 1] * step % P);
        for (int s = 0; s < n; s += 2 * half)
            for (int i = 0; i < half; i++) {
                int u = a[s + i], v = (int)((long long)a[s + half + i] * w[i] % P);
                a[s + i] = u >= P - v ? u - (P - v) : u + v;
                a[s + half + i] = u >= v ? u - v : u - v + P;
            }
    }
    free(w);
}

/* returns a new array of na + nb - 1 values; na and nb are at least 1 */
static int* multiply(const int* x, int na, const int* y, int nb) {
    int out = na + nb - 1, n = 1;
    while (n < out) n *= 2;
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    memcpy(a, x, na * sizeof(int));
    memcpy(b, y, nb * sizeof(int));
    ntt(a, n, 0);
    ntt(b, n, 0);
    long long scale = power_mod(n, P - 2);
    for (int i = 0; i < n; i++) a[i] = (int)((long long)a[i] * b[i] % P * scale % P);
    ntt(a, n, 1);
    free(b);
    return a;
}

/* the first n terms of 1 / a, where a has na terms */
static int* series_inverse(const int* a, int na, int n) {
    int* g = (int*)calloc(n + 1, sizeof(int));
    if (n == 0) return g;
    g[0] = power_mod(a[0], P - 2);
    int have = 1;
    while (have < n) {
        int m = 2 * have < n ? 2 * have : n;
        int used = m < na ? m : na;
        int* product = multiply(a, used, g, have);
        int* t = (int*)calloc(m, sizeof(int));
        for (int i = 0; i < m && i < used + have - 1; i++) t[i] = (P - product[i]) % P;
        t[0] = (t[0] + 2) % P;
        int* better = multiply(g, have, t, m);
        memcpy(g, better, m * sizeof(int));
        free(product);
        free(t);
        free(better);
        have = m;
    }
    return g;
}

static long long square_root(long long x) {
    if (power_mod(x, (P - 1) / 2) != 1) return -1;
    int m = 23;
    long long c = power_mod(3, 119), t = power_mod(x, 119), r = power_mod(x, 60);
    while (t != 1) {
        int i = 0;
        for (long long u = t; u != 1; u = u * u % P) i++;
        long long b = power_mod(c, 1LL << (m - i - 1));
        m = i;
        c = b * b % P;
        t = t * c % P;
        r = r * b % P;
    }
    return r < P - r ? r : P - r;
}

/* Fill a[0..n-1] and return 1, or return 0 if there is no register. */
int recover_shelf(int n, const int* c, int* a) {
    int t = 0;
    for (int i = 0; i < n; i++) a[i] = 0;
    while (t < n && c[t] == 0) t++;
    if (t == n) return 1;
    long long first = t % 2 == 0 ? square_root(c[t]) : -1;
    if (first < 0) return 0;
    int len = n - t, m = 1;
    int* r = (int*)calloc(len, sizeof(int));
    r[0] = (int)first;
    long long half = (P + 1) / 2;
    while (m < len) {
        m = 2 * m < len ? 2 * m : len;
        int* inv = series_inverse(r, m, m);
        int* q = multiply(c + t, m, inv, m);
        for (int i = 0; i < m; i++) r[i] = (int)((r[i] + (long long)q[i]) * half % P);
        free(inv);
        free(q);
    }
    memcpy(a + t / 2, r, len * sizeof(int));
    free(r);
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    if (!recover_shelf(n, c, a)) printf("-1");
    else
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", a[i]);
    printf("\n");
    free(c);
    free(a);
    return 0;
}
