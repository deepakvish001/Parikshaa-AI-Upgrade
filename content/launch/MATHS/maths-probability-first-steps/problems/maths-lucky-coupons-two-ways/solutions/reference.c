#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

#define LIMIT 200000
static long long fact[LIMIT + 1], inv[LIMIT + 1];

long long power(long long b, long long e) {
    long long r = 1;
    b %= M;
    while (e > 0) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv[b] % M * inv[a - b] % M;
}

void build(void) {
    fact[0] = 1;
    for (int i = 1; i <= LIMIT; i++) fact[i] = fact[i - 1] * i % M;
    inv[LIMIT] = power(fact[LIMIT], M - 2);
    for (int i = LIMIT; i > 0; i--) inv[i - 1] = inv[i] * i % M;
}
/* queries holds n, g, k, j for each question; write putBack, keep into out. */
void coupon_chances(int q, const int* queries, long long* out) {
    build();
    for (int t = 0; t < q; t++) {
        int n = queries[4 * t], g = queries[4 * t + 1], k = queries[4 * t + 2], j = queries[4 * t + 3];
        long long one = power(n, M - 2);
        long long back = choose(k, j) * power(g * one % M, j) % M * power((n - g) * one % M, k - j) % M;
        long long ways = choose(g, j) * choose(n - g, k - j) % M;
        long long keep = ways * power(choose(n, k), M - 2) % M;
        out[2 * t] = back;
        out[2 * t + 1] = keep;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* queries = (int*)malloc(4 * q * sizeof(int));
    long long* out = (long long*)malloc(2 * q * sizeof(long long));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &queries[i]);
    coupon_chances(q, queries, out);
    for (int t = 0; t < q; t++) printf("%lld %lld\n", out[2 * t], out[2 * t + 1]);
    free(queries);
    free(out);
    return 0;
}
