#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int total_opening(const int* c, int m) {
    const long long mod = 1000000007;
    int n = 0;
    for (int i = 0; i < m; i++) n += c[i];
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    long long* piece = (long long*)malloc((n + 1) * sizeof(long long));
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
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
    ways[0] = 1;
    int top = 0;
    for (int k = 0; k < m; k++) {
        int size = c[k];
        for (int d = 0; d <= size; d++) piece[d] = inv[d] * inv[size - d] % mod * inv[size - d] % mod;
        for (int now = top + size; now >= 0; now--) {
            long long value = 0;
            int low = now > top ? now - top : 0;
            for (int d = low; d <= size && d <= now; d++) value = (value + ways[now - d] * piece[d]) % mod;
            ways[now] = value;
        }
        top += size;
    }
    long long total = 0;
    for (int length = 1; length <= n; length++) {
        long long rest = fact[n - length] * fact[n - length] % mod;
        total = (total + fact[length] * rest % mod * ways[length]) % mod;
    }
    free(fact);
    free(inv);
    free(piece);
    free(ways);
    return (int)total;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* c = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &c[i]);
    printf("%d\n", total_opening(c, m));
    free(c);
    return 0;
}
