#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[2000001], inverse[2000001];

static void build(int limit) {
    fact[0] = 1;
    for (int i = 1; i <= limit; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[limit];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[limit] = result;
    for (int i = limit; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
}

static long long choose(int n, int k) {
    if (k < 0) return 0;
    return fact[n] * inverse[k] % MOD * inverse[n - k] % MOD;
}

long long count_orders(int h, int p, int q) {
    if (q < h || h + p - q < 0) return 0;
    return (choose(p + q, q - h) - choose(p + q, q - h - 1) + MOD) % MOD;
}

int main(void) {
    static int days[30000][3];
    int t, limit = 0;
    if (scanf("%d", &t) != 1) return 0;
    for (int d = 0; d < t; d++) {
        scanf("%d %d %d", &days[d][0], &days[d][1], &days[d][2]);
        if (days[d][1] + days[d][2] > limit) limit = days[d][1] + days[d][2];
    }
    build(limit);
    for (int d = 0; d < t; d++) printf("%lld\n", count_orders(days[d][0], days[d][1], days[d][2]));
    return 0;
}
