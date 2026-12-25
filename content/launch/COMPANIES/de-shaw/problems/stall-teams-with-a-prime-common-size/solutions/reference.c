#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define LIMIT 100005

static int seen[LIMIT];
static char composite[LIMIT];
static long long fact[LIMIT], inv[LIMIT], exact[LIMIT];

static long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long prime_teams(int n, int k, const int *a) {
    int top = 0;
    for (int i = 0; i < n; i++) {
        seen[a[i]]++;
        if (a[i] > top) top = a[i];
    }
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    for (int p = 2; p <= top; p++)
        if (!composite[p])
            for (int m = 2 * p; m <= top; m += p) composite[m] = 1;
    long long total = 0;
    for (int d = top; d > 1; d--) {
        int have = 0;
        long long bigger = 0;
        for (int m = d; m <= top; m += d) {
            have += seen[m];
            bigger += exact[m];
        }
        if (have < k) continue;
        long long ways = fact[have] * inv[k] % MOD * inv[have - k] % MOD;
        exact[d] = ((ways - bigger) % MOD + MOD) % MOD;
        if (!composite[d]) total = (total + exact[d]) % MOD;
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    printf("%lld\n", prime_teams(n, k, a));
    return 0;
}
