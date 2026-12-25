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

long long *fact, *inv;

/* Returns the product of the block polynomials of ragas lo..hi-1; it has total[hi]-total[lo]+1 values. */
int* product_of(const int* counts, const int* total, int lo, int hi) {
    if (hi - lo == 1) {
        int c = counts[lo];
        int* poly = (int*)calloc(c + 1, sizeof(int));
        for (int b = 1; b <= c; b++) poly[b] = fact[c - 1] * inv[b - 1] % MOD * inv[c - b] % MOD * inv[b] % MOD;
        return poly;
    }
    int half = (total[lo] + total[hi]) / 2, mid = lo + 1, high = hi - 1;
    while (mid < high) {
        int m = (mid + high) / 2;
        if (total[m] < half) mid = m + 1;
        else high = m;
    }
    int na = total[mid] - total[lo] + 1, nb = total[hi] - total[mid] + 1;
    int* a = product_of(counts, total, lo, mid);
    int* b = product_of(counts, total, mid, hi);
    int* out;
    if ((long long)na * nb > 3000) {
        out = multiply(a, na, b, nb);
    } else {
        out = (int*)calloc(na + nb - 1, sizeof(int));
        for (int i = 0; i < na; i++)
            for (int j = 0; j < nb; j++) out[i + j] = (out[i + j] + (long long)a[i] * b[j]) % MOD;
    }
    free(a);
    free(b);
    return out;
}

/* Fills out[0..n-1] with the number of programmes with exactly K repeats. */
void neighbour_counts(const int* counts, int r, int n, int* out) {
    int* total = (int*)calloc(r + 1, sizeof(int));
    for (int i = 0; i < r; i++) total[i + 1] = total[i] + counts[i];
    fact = (long long*)malloc((n + 1) * sizeof(long long));
    inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    int* blocks = product_of(counts, total, 0, r);
    int* weighted = (int*)malloc(n * sizeof(int));
    int* signs = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < n; j++) {
        weighted[n - 1 - j] = blocks[n - j] * fact[n - j] % MOD * fact[j] % MOD;
        signs[j] = j % 2 == 0 ? inv[j] : MOD - inv[j];
    }
    int* joined = multiply(weighted, n, signs, n);
    for (int k = 0; k < n; k++) out[k] = joined[n - 1 - k] * inv[k] % MOD;
    free(total);
    free(blocks);
    free(weighted);
    free(signs);
    free(joined);
}

int main(void) {
    int r, n = 0;
    if (scanf("%d", &r) != 1) return 0;
    int* counts = (int*)malloc(r * sizeof(int));
    for (int i = 0; i < r; i++) {
        scanf("%d", &counts[i]);
        n += counts[i];
    }
    int* out = (int*)calloc(n, sizeof(int));
    neighbour_counts(counts, r, n, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
