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

/* pitches are 1..10. Fills out[0..n-m] with the gap of every start. */
void pitch_gaps(const int* recording, int n, const int* phrase, int m, long long* out) {
    long long* both = (long long*)calloc(n - m + 1, sizeof(long long));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int level = 1; level <= 10; level++) {
        for (int i = 0; i < n; i++) a[i] = recording[i] >= level;
        for (int i = 0; i < m; i++) b[i] = phrase[m - 1 - i] >= level;
        int* product = multiply(a, n, b, m);
        for (int s = 0; s <= n - m; s++) both[s] += product[m - 1 + s];
        free(product);
    }
    long long total = 0, window = 0;
    for (int i = 0; i < m; i++) {
        total += phrase[i];
        window += recording[i];
    }
    for (int s = 0; s <= n - m; s++) {
        out[s] = window + total - 2 * both[s];
        if (s + m < n) window += recording[s + m] - recording[s];
    }
    free(a);
    free(b);
    free(both);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* recording = (int*)malloc(n * sizeof(int));
    int* phrase = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &recording[i]);
    for (int i = 0; i < m; i++) scanf("%d", &phrase[i]);
    long long* out = (long long*)calloc(n - m + 1, sizeof(long long));
    pitch_gaps(recording, n, phrase, m, out);
    for (int s = 0; s <= n - m; s++) printf("%lld ", out[s]);
    printf("\n");
    return 0;
}
