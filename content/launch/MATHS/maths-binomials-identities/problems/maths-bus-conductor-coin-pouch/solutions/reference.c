#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

long long count_queues(int a, int b, int c, int d) {
    if (c + a - b < 0 || c + a - b > d) return 0;
    int n = a + b;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    inv[n] = power(fact[n], M - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    int period = d + 2;
    long long total = 0;
    for (int j = a % period; j <= n; j += period)
        total = (total + fact[n] * inv[j] % M * inv[n - j]) % M;
    for (int j = ((b - c - 1) % period + period) % period; j <= n; j += period)
        total = (total - fact[n] * inv[j] % M * inv[n - j] % M + M) % M;
    free(fact);
    free(inv);
    return total;
}

int main(void) {
    int a, b, c, d;
    if (scanf("%d %d %d %d", &a, &b, &c, &d) != 4) return 0;
    printf("%lld\n", count_queues(a, b, c, d));
    return 0;
}
