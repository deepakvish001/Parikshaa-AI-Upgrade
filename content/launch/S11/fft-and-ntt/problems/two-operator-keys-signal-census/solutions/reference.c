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

/* p is prime. Fills result[0..p-1] with the number of pairs i < j for every signal, modulo MOD. */
void signal_counts(int p, const int* keys, int n, int* result) {
    int* cnt = (int*)calloc(p, sizeof(int));
    for (int i = 0; i < n; i++) cnt[keys[i]]++;
    int factors[40], nf = 0;
    for (int rest = p - 1, q = 2; rest > 1; q++)
        if (rest % q == 0) {
            factors[nf++] = q;
            while (rest % q == 0) rest /= q;
        }
    int g = 1;
    while (1) {
        int good = 1;
        for (int i = 0; i < nf; i++) {
            long long r = 1, b = g;
            for (int e = (p - 1) / factors[i]; e > 0; e >>= 1, b = b * b % p)
                if (e & 1) r = r * b % p;
            if (r == 1) good = 0;
        }
        if (good) break;
        g++;
    }
    int* byLog = (int*)calloc(p, sizeof(int));
    for (int e = 0, x = 1; e < p - 1; e++, x = (long long)x * g % p) byLog[e] = cnt[x];
    int* product = multiply(byLog, p - 1, byLog, p - 1);
    long long* same = (long long*)calloc(p, sizeof(long long));
    for (int v = 1; v < p; v++) same[(long long)v * v % p] += cnt[v];
    long long half = (MOD + 1) / 2;
    for (int e = 0, x = 1; e < p - 1; e++, x = (long long)x * g % p) {
        long long ordered = product[e];
        if (e + p - 1 < 2 * p - 3) ordered += product[e + p - 1];
        result[x] = (ordered - same[x] + MOD) % MOD * half % MOD;
    }
    long long zeros = cnt[0];
    result[0] = (zeros * (zeros - 1) / 2 + zeros * (n - zeros)) % MOD;
    free(cnt);
    free(byLog);
    free(product);
    free(same);
}

int main(void) {
    int p, n;
    if (scanf("%d %d", &p, &n) != 2) return 0;
    int* keys = (int*)malloc(n * sizeof(int));
    int* result = (int*)calloc(p, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &keys[i]);
    signal_counts(p, keys, n, result);
    for (int i = 0; i < p; i++) printf("%d ", result[i]);
    printf("\n");
    return 0;
}
