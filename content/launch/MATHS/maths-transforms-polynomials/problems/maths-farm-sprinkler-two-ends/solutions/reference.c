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

/* Fill out[0..m-2] with the values left in beds L .. L+m-2. */
void left_over(int n, int m, int L, const int* f, const int* g, int* out) {
    int rest = n - m + 1 - L;
    int* water = (int*)malloc(n * sizeof(int));
    memcpy(water, f, n * sizeof(int));
    if (L > 0) {
        int* inv = series_inverse(g, m, L);
        int* front = multiply(f, L, inv, L);
        int* one = multiply(front, L, g, m);
        for (int i = 0; i < L + m - 1; i++) water[i] = (water[i] - one[i] + P) % P;
        free(inv);
        free(front);
        free(one);
    }
    if (rest > 0) {
        int* back_f = (int*)malloc(rest * sizeof(int));
        int* back_g = (int*)malloc(m * sizeof(int));
        for (int i = 0; i < rest; i++) back_f[i] = f[n - 1 - i];
        for (int i = 0; i < m; i++) back_g[i] = g[m - 1 - i];
        int* inv = series_inverse(back_g, m, rest);
        int* quotient = multiply(back_f, rest, inv, rest);
        int* back = (int*)malloc(rest * sizeof(int));
        for (int i = 0; i < rest; i++) back[i] = quotient[rest - 1 - i];
        int* two = multiply(back, rest, g, m);
        for (int i = 0; i < rest + m - 1; i++) water[L + i] = (water[L + i] - two[i] + P) % P;
        free(back_f);
        free(back_g);
        free(inv);
        free(quotient);
        free(back);
        free(two);
    }
    memcpy(out, water + L, (m - 1) * sizeof(int));
    free(water);
}

int main(void) {
    int n, m, L;
    if (scanf("%d %d %d", &n, &m, &L) != 3) return 0;
    int* f = (int*)malloc(n * sizeof(int));
    int* g = (int*)malloc(m * sizeof(int));
    int* out = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    for (int i = 0; i < m; i++) scanf("%d", &g[i]);
    left_over(n, m, L, f, g, out);
    for (int i = 0; i < m - 1; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    free(f);
    free(g);
    free(out);
    return 0;
}
