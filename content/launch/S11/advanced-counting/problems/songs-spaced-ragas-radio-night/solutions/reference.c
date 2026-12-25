#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_of(long long b, long long e) {
    const long long mod = 1000000007LL;
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    return r;
}

/* n songs, k groups, any d songs in a row differ. Returns the number of plans modulo 1000000007. */
long long count_plans(long long n, long long k, long long d) {
    const long long mod = 1000000007LL;
    if (k > n) return 0;
    if (n < d) return k == n ? 1 : 0;
    if (k < d) return 0;
    long long size = n - d + 1;
    int groups = (int)(k - d + 1);
    long long* fact = (long long*)malloc((groups + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((groups + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= groups; i++) fact[i] = fact[i - 1] * i % mod;
    inv[groups] = power_of(fact[groups], mod - 2);
    for (int i = groups; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    long long total = 0;
    for (int i = 0; i <= groups; i++) {
        long long term = inv[i] * inv[groups - i] % mod * power_of(groups - i, size) % mod;
        total = (i % 2 ? total - term + mod : total + term) % mod;
    }
    free(fact);
    free(inv);
    return total;
}

int main(void) {
    long long n, k, d;
    if (scanf("%lld %lld %lld", &n, &k, &d) != 3) return 0;
    printf("%lld\n", count_plans(n, k, d));
    return 0;
}
