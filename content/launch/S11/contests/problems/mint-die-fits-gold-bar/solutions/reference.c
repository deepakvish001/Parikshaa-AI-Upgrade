#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353u

static unsigned roots[1 << 18];

static unsigned long long power(unsigned long long x, unsigned e) {
    unsigned long long r = 1;
    for (; e; e >>= 1, x = x * x % P)
        if (e & 1) r = r * x % P;
    return r;
}

static void transform(unsigned* a, int size) {
    for (int i = 1, j = 0; i < size; i++) {
        int bit = size >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) {
            unsigned s = a[i];
            a[i] = a[j];
            a[j] = s;
        }
    }
    for (int half = 1; half < size; half *= 2)
        for (int i = 0; i < size; i += 2 * half)
            for (int k = 0; k < half; k++) {
                unsigned u = a[i + k], v = (unsigned long long)a[i + half + k] * roots[half + k] % P;
                a[i + k] = u + v < P ? u + v : u + v - P;
                a[i + half + k] = u >= v ? u - v : u + P - v;
            }
}

static unsigned* product(const unsigned* x, const unsigned* y, int size) {
    unsigned* r = (unsigned*)malloc(size * sizeof(unsigned));
    for (int i = 0; i < size; i++) r[i] = (unsigned long long)x[i] * y[i] % P;
    transform(r, size);
    for (int i = 1, j = size - 1; i < j; i++, j--) {
        unsigned s = r[i];
        r[i] = r[j];
        r[j] = s;
    }
    unsigned long long inv = power(size, P - 2);
    for (int i = 0; i < size; i++) r[i] = r[i] * inv % P;
    return r;
}

/* Writes the positions (from 1, increasing) where the die fits into found and returns how many there are. */
int fit_positions(int n, const int* bar, int m, const int* die, int* found) {
    int size = 1;
    while (size < n + m) size *= 2;
    roots[0] = 1;
    for (int half = 1; half < size; half *= 2) {
        unsigned long long step = power(3, (P - 1) / (2 * half)), w = 1;
        for (int k = 0; k < half; k++, w = w * step % P) roots[half + k] = w;
    }
    unsigned *t[3], *p[3];
    for (int e = 0; e < 3; e++) {
        t[e] = (unsigned*)calloc(size, sizeof(unsigned));
        p[e] = (unsigned*)calloc(size, sizeof(unsigned));
    }
    for (int i = 0; i < n; i++)
        if (bar[i]) t[0][i] = 1, t[1][i] = bar[i], t[2][i] = bar[i] * bar[i];
    for (int i = 0; i < m; i++) {
        int v = die[m - 1 - i];
        if (v) p[0][i] = 1, p[1][i] = v, p[2][i] = v * v;
    }
    for (int e = 0; e < 3; e++) transform(t[e], size), transform(p[e], size);
    unsigned* count = product(t[0], p[0], size);
    unsigned *a = product(t[1], p[0], size), *b = product(t[0], p[1], size);
    unsigned *c = product(t[2], p[0], size), *d = product(t[1], p[1], size), *e = product(t[0], p[2], size);
    int used = 0;
    for (int i = 0; i + m <= n; i++) {
        int at = i + m - 1;
        long long k = count[at], total = (long long)a[at] - b[at];
        long long squares = (long long)c[at] - 2LL * d[at] + e[at];
        if (k * squares == total * total) found[used++] = i + 1;
    }
    return used;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* bar = (int*)malloc(n * sizeof(int));
    int* die = (int*)malloc(m * sizeof(int));
    int* found = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &bar[i]);
    for (int i = 0; i < m; i++) scanf("%d", &die[i]);
    int used = fit_positions(n, bar, m, die, found);
    printf("%d\n", used);
    for (int i = 0; i < used; i++) printf("%d%c", found[i], i + 1 < used ? ' ' : '\n');
    return 0;
}
