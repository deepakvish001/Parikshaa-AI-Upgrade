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

/* a = a * b on a circle of `size` places. */
void around(int* a, const int* b, int size) {
    int* full = multiply(a, size, b, size);
    for (int i = 0; i < size; i++) a[i] = (full[i] + (i + size < 2 * size - 1 ? full[i + size] : 0)) % MOD;
    free(full);
}

/* Fills odds[0..m-1] with the probability (mod MOD) of every position after k turns. */
void needle_odds(int m, int s, int k, const int* jumps, int t, int* odds) {
    int size = 2 * (m - 1);
    int share = power(2 * t, MOD - 2);
    int* step = (int*)calloc(size, sizeof(int));
    int* result = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < t; i++) {
        int d = jumps[i];
        step[d] = (step[d] + share) % MOD;
        step[size - d] = (step[size - d] + share) % MOD;
    }
    result[0] = 1;
    while (k > 0) {
        if (k & 1) around(result, step, size);
        k >>= 1;
        if (k) around(step, step, size);
    }
    int start = s - 1;
    for (int x = 0; x < m; x++) {
        long long value = result[(x - start + size) % size];
        if (x > 0 && x < m - 1) value += result[((-x - start) % size + size) % size];
        odds[x] = value % MOD;
    }
    free(step);
    free(result);
}

int main(void) {
    int m, s, k, t;
    if (scanf("%d %d %d %d", &m, &s, &k, &t) != 4) return 0;
    int* jumps = (int*)malloc(t * sizeof(int));
    int* odds = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < t; i++) scanf("%d", &jumps[i]);
    needle_odds(m, s, k, jumps, t, odds);
    for (int i = 0; i < m; i++) printf("%d ", odds[i]);
    printf("\n");
    return 0;
}
