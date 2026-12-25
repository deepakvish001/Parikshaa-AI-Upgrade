#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long count_jingles(long long n, long long k, long long p, long long q) {
    int s = (int)(p + q);
    long long* inverse = (long long*)malloc((s + 2) * sizeof(long long));
    inverse[1] = 1;
    for (int i = 2; i <= s + 1; i++) inverse[i] = (MOD - MOD / i) * inverse[MOD % i] % MOD;
    long long before = 0, coef = 1, total = 0;
    for (int j = 0; j <= s; j++) {
        long long base = ((k - 2 * j) % MOD + MOD) % MOD;
        total = (total + coef * power(base, n)) % MOD;
        long long after = ((p - q) * coef - (s - j + 1) * before) % MOD;
        after = (after + MOD) % MOD * inverse[j + 1] % MOD;
        before = coef;
        coef = after;
    }
    free(inverse);
    return total * power((MOD + 1) / 2, s) % MOD;
}

int main(void) {
    long long n, k, p, q;
    if (scanf("%lld %lld %lld %lld", &n, &k, &p, &q) != 4) return 0;
    printf("%lld\n", count_jingles(n, k, p, q));
    return 0;
}
