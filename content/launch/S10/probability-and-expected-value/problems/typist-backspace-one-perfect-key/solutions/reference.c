#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the n expected times modulo 998244353 into result. */
void times_with_practice(int n, const int* a, long long* result) {
    const long long MOD = 998244353;
    long long inv[101];
    inv[1] = 1;
    for (int x = 2; x <= 100; x++) inv[x] = (MOD - (MOD / x) * inv[MOD % x] % MOD) % MOD;
    long long* grow = (long long*)malloc(n * sizeof(long long));
    long long* pull = (long long*)malloc(n * sizeof(long long));
    long long t = 0, done = 0;
    for (int i = 0; i < n; i++) {
        grow[i] = 100 * inv[a[i]] % MOD;
        pull[i] = (100 - a[i]) * inv[a[i]] % MOD;
        result[i] = done;
        t = (grow[i] + pull[i] * t) % MOD;
        done = (done + t) % MOD;
    }
    long long fixed_part = 0, slope = 0;
    for (int i = n - 1; i >= 0; i--) {
        result[i] = (result[i] + 1 + fixed_part + slope) % MOD;
        fixed_part = (fixed_part + (1 + slope) * grow[i]) % MOD;
        slope = (1 + slope) * pull[i] % MOD;
    }
    free(grow);
    free(pull);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    long long* result = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    times_with_practice(n, a, result);
    for (int i = 0; i < n; i++) printf("%lld%c", result[i], i + 1 < n ? ' ' : '\n');
    free(a);
    free(result);
    return 0;
}
