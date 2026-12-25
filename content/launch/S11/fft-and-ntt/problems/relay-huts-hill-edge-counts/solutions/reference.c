#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void ntt(int* a, int n, int inverse) {
    int* w = (int*)malloc(n * sizeof(int));
    for (int h = 1; h < n; h *= 2) {
        long long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
        if (inverse) step = power(step, MOD - 2);
        for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = cur;
    }
    for (int k = 1; k < n; k *= 2) {
        int h = inverse ? k : n / (2 * k);
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (inverse) v = (long long)v * w[h + j] % MOD;
                int sum = u + v >= MOD ? u + v - MOD : u + v;
                int dif = u - v < 0 ? u - v + MOD : u - v;
                a[s + j] = sum;
                a[s + j + h] = inverse ? dif : (long long)dif * w[h + j] % MOD;
            }
    }
    free(w);
}

/* Returns a new array of na + nb - 1 values (mod MOD). */
int* multiply(const int* a, int na, const int* b, int nb) {
    int size = na + nb - 1, n = 1;
    while (n < size) n *= 2;
    int* x = (int*)calloc(n, sizeof(int));
    int* y = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < na; i++) x[i] = a[i];
    for (int i = 0; i < nb; i++) y[i] = b[i];
    ntt(x, n, 0);
    ntt(y, n, 0);
    long long scale = power(n, MOD - 2);
    for (int i = 0; i < n; i++) x[i] = (long long)x[i] * y[i] % MOD * scale % MOD;
    ntt(x, n, 1);
    free(y);
    return x;
}

/* Writes v(r, 1..c) into row, for a grid with r rows and c columns. */
void far_row(int r, int c, int p, int q, const int* top, const int* left, int* row) {
    int size = r + c;
    long long* fact = (long long*)malloc(size * sizeof(long long));
    long long* inv = (long long*)malloc(size * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[size - 1] = power(fact[size - 1], MOD - 2);
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long down = power(q, r) * inv[r - 1] % MOD, step = 1;
    int* share = (int*)malloc(c * sizeof(int));
    int* values = (int*)malloc(r * sizeof(int));
    int* facts = (int*)malloc((size - 1) * sizeof(int));
    for (int i = 0; i < size - 1; i++) facts[i] = fact[i];
    for (int d = 0; d < c; d++, step = step * p % MOD) share[d] = fact[r - 1 + d] * inv[d] % MOD * down % MOD * step % MOD;
    int* fromTop = multiply(top, c, share, c);
    step = 1;
    for (int e = 0; e < r; e++, step = step * q % MOD) values[r - 1 - e] = left[r - 1 - e] * step % MOD * inv[e] % MOD;
    int* joined = multiply(values, r, facts, size - 1);
    step = p;
    for (int j = 0; j < c; j++, step = step * p % MOD) row[j] = (fromTop[j] + joined[r - 1 + j] * inv[j] % MOD * step) % MOD;
    free(fact);
    free(inv);
    free(share);
    free(values);
    free(facts);
    free(fromTop);
    free(joined);
}

/* Fills bottom (c values) and right (r values). */
void relay_edges(int r, int c, int p, int q, const int* top, const int* left, int* bottom, int* right) {
    far_row(r, c, p, q, top, left, bottom);
    far_row(c, r, q, p, left, top, right);
}

int main(void) {
    int r, c, p, q;
    if (scanf("%d %d %d %d", &r, &c, &p, &q) != 4) return 0;
    int* top = (int*)malloc(c * sizeof(int));
    int* left = (int*)malloc(r * sizeof(int));
    int* bottom = (int*)calloc(c, sizeof(int));
    int* right = (int*)calloc(r, sizeof(int));
    for (int i = 0; i < c; i++) scanf("%d", &top[i]);
    for (int i = 0; i < r; i++) scanf("%d", &left[i]);
    relay_edges(r, c, p, q, top, left, bottom, right);
    for (int i = 0; i < c; i++) printf("%d ", bottom[i]);
    printf("\n");
    for (int i = 0; i < r; i++) printf("%d ", right[i]);
    printf("\n");
    return 0;
}
