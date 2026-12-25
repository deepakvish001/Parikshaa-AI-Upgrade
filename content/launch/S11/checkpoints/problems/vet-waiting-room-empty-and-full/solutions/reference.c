#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
static long long fact[1000005], inv[1000005];

static long long every(long long start, long long m, int n) {
    long long total = 0;
    for (long long u = ((start % m) + m) % m; u <= n; u += m) total = (total + inv[u] * inv[n - u]) % M;
    return total * fact[n] % M;
}

static long long paths(int lo, int hi, int s, int a, int d) {
    int end = s + a - d;
    if (s < lo || s > hi || end < lo || end > hi) return 0;
    long long m = hi - lo + 2;
    return (every(a, m, a + d) - every(d - 1 - (s - lo), m, a + d) + M) % M;
}

long long count_mornings(int c, int s, int a, int d) {
    int n = a + d;
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    long long b = fact[n], r = 1;
    for (long long e = M - 2; e > 0; e >>= 1) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
    }
    inv[n] = r;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = paths(0, c, s, a, d) - paths(1, c, s, a, d) - paths(0, c - 1, s, a, d) + paths(1, c - 1, s, a, d);
    return ((total % M) + M) % M;
}

int main(void) {
    int c, s, a, d;
    if (scanf("%d %d %d %d", &c, &s, &a, &d) != 4) return 0;
    printf("%lld\n", count_mornings(c, s, a, d));
    return 0;
}
