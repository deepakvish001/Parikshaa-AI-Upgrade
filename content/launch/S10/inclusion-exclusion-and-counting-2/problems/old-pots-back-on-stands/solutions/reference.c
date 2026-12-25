#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[1000001], inverse[1000001];

static long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

static long long choose(int a, int b) {
    return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD;
}

long long count_placements(int n, int m, int r) {
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inverse[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    int old = m - r;
    long long total = 0;
    for (int j = 0; j <= old; j++) {
        long long ways = choose(old, j) * fact[n - r - j] % MOD;
        total = (total + (j % 2 == 0 ? ways : MOD - ways)) % MOD;
    }
    return total * choose(m, r) % MOD;
}

int main(void) {
    int n, m, r;
    if (scanf("%d %d %d", &n, &m, &r) != 3) return 0;
    printf("%lld\n", count_placements(n, m, r));
    return 0;
}
