#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int peak_total(int a, int b) {
    const long long mod = 1000000007;
    int n = a + b;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    long long total = 0;
    for (int h = 1; h <= a; h++) {
        int ups = a > b + h ? a : b + h;
        total = (total + fact[n] * inv[ups] % mod * inv[n - ups]) % mod;
    }
    free(fact);
    free(inv);
    return (int)total;
}

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    printf("%d\n", peak_total(a, b));
    return 0;
}
