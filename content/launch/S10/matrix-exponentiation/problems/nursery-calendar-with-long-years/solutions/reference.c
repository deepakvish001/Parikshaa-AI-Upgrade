#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static void times(const long long* x, const long long* y, long long* out) {
    long long z[4] = {(x[0] * y[0] + x[1] * y[2]) % MOD, (x[0] * y[1] + x[1] * y[3]) % MOD,
                      (x[2] * y[0] + x[3] * y[2]) % MOD, (x[2] * y[1] + x[3] * y[3]) % MOD};
    memcpy(out, z, sizeof(z));
}

static void power(const long long* from, long long e, long long* result) {
    long long base[4] = {from[0], from[1], from[2], from[3]};
    result[0] = 1, result[1] = 0, result[2] = 0, result[3] = 1;
    for (; e > 0; e >>= 1) {
        if (e & 1) times(base, result, result);
        times(base, base, base);
    }
}

long long plants_after(long long n, long long k, long long d, long long y, long long g, const long long* c, long long m) {
    long long year[4] = {1, 0, 0, 1}, one[4] = {0, 0, 1, 1};
    for (long long i = 0; i < m; i++) {
        one[1] = c[i] % MOD;
        times(one, year, year);
    }
    long long block[4], all[4], part[4];
    power(year, k, block);
    one[1] = d % MOD;
    times(one, block, block);
    long long length = k * m + 1, rest = n % length;
    power(block, n / length, all);
    power(year, rest / m, part);
    times(part, all, all);
    for (long long i = 0; i < rest % m; i++) {
        one[1] = c[i] % MOD;
        times(one, all, all);
    }
    y %= MOD, g %= MOD;
    return ((all[0] + all[2]) % MOD * y + (all[1] + all[3]) % MOD * g) % MOD;
}

int main(void) {
    long long m, n, k, d, y, g;
    if (scanf("%lld %lld %lld %lld %lld %lld", &m, &n, &k, &d, &y, &g) != 6) return 0;
    long long* c = (long long*)malloc(m * sizeof(long long));
    for (long long i = 0; i < m; i++) scanf("%lld", &c[i]);
    printf("%lld\n", plants_after(n, k, d, y, g, c, m));
    free(c);
    return 0;
}
