#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static void transform(long long* a, int size) {
    for (int h = 1; h < size; h *= 2)
        for (int i = 0; i < size; i += 2 * h)
            for (int j = i; j < i + h; j++) {
                long long u = a[j], v = a[j + h];
                a[j] = (u + v) % MOD;
                a[j + h] = (u - v + MOD) % MOD;
            }
}

/* Writes the 2^m counts modulo 998244353 into res. */
void stamp_counts(int m, int k, const int* code, int n, long long* res) {
    int size = 1 << m;
    long long* f = (long long*)calloc(size, sizeof(long long));
    for (int i = 0; i < n; i++) f[code[i]]++;
    transform(f, size);
    for (int s = 0; s < size; s++) {
        long long sign = f[s], a = 0, b = 1, q = n - 1;
        for (int i = 29; i >= 0; i--) {
            long long na = a * ((2 * b - sign * a % MOD + MOD) % MOD) % MOD;
            long long nb = (b * b - q * (a * a % MOD) % MOD + MOD) % MOD;
            a = na;
            b = nb;
            if ((k - 1) >> i & 1) {
                long long c = (sign * b - q * a % MOD + MOD) % MOD;
                a = b;
                b = c;
            }
        }
        res[s] = (sign * b - (long long)n * a % MOD + MOD) % MOD;
    }
    transform(res, size);
    long long share = 1, base = size, e = MOD - 2;
    for (; e; e >>= 1, base = base * base % MOD)
        if (e & 1) share = share * base % MOD;
    for (int i = 0; i < size; i++) res[i] = res[i] * share % MOD;
    free(f);
}

int main(void) {
    int m, n, k;
    if (scanf("%d %d %d", &m, &n, &k) != 3) return 0;
    int* code = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &code[i]);
    long long* res = (long long*)malloc((1 << m) * sizeof(long long));
    stamp_counts(m, k, code, n, res);
    for (int i = 0; i < (1 << m); i++) printf(i ? " %lld" : "%lld", res[i]);
    printf("\n");
    free(code);
    free(res);
    return 0;
}
