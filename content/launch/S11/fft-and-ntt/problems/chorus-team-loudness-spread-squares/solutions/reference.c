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

int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* Fills out[0..n-1] with the sum of (max - min)^2 for k = 1..n, modulo MOD. */
void spread_totals(const int* a, int n, int* out) {
    int* v = (int*)malloc(n * sizeof(int));
    int* rev = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) v[i] = a[i];
    qsort(v, n, sizeof(int), by_value);
    for (int i = 0; i < n; i++) v[i] %= MOD;
    for (int i = 0; i < n; i++) rev[i] = v[n - 1 - i];
    int* cross = multiply(v, n, rev, n);
    long long* squares = (long long*)calloc(n + 1, sizeof(long long));
    long long* fact = (long long*)calloc(n + 1, sizeof(long long));
    long long* inv = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) squares[i + 1] = (squares[i] + (long long)v[i] * v[i]) % MOD;
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    int* weighted = (int*)calloc(n, sizeof(int));
    int* back = (int*)malloc(n * sizeof(int));
    for (int d = 1; d < n; d++) {
        long long pairs = (squares[n] - squares[d] + squares[n - d] - 2LL * cross[n - 1 + d]) % MOD;
        weighted[d] = (pairs + MOD) % MOD * fact[d - 1] % MOD;
    }
    for (int i = 0; i < n; i++) back[i] = inv[n - 1 - i];
    int* joined = multiply(weighted, n, back, n);
    out[0] = 0;
    for (int k = 2; k <= n; k++) out[k - 1] = joined[k - 1 + n - 1] * inv[k - 2] % MOD;
    free(v);
    free(rev);
    free(cross);
    free(squares);
    free(fact);
    free(inv);
    free(weighted);
    free(back);
    free(joined);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* out = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    spread_totals(a, n, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
