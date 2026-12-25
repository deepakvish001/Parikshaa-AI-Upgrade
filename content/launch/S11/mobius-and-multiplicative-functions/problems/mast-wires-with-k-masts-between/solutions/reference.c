#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define L 1000000
static long long s0[L + 1], s1[L + 1], s2[L + 1];
static int mu[L + 1], ready;

static void build(void) {
    if (ready) return;
    ready = 1;
    mu[1] = 1;
    for (int d = 1; d <= L; d++)
        for (int x = 2 * d; x <= L; x += d) mu[x] -= mu[d];
    for (int d = 1; d <= L; d++) {
        s0[d] = s0[d - 1] + mu[d];
        s1[d] = ((s1[d - 1] + (long long)mu[d] * d) % MOD + MOD) % MOD;
        s2[d] = ((s2[d - 1] + (long long)mu[d] * d % MOD * d) % MOD + MOD) % MOD;
    }
}
long long count_wires(long long n, long long m, long long k) {
    build();
    long long g = k + 1;
    long long axis = (n * (m > g ? m - g : 0) + m * (n > g ? n - g : 0)) % MOD;
    long long a = (n - 1) / g, b = (m - 1) / g;
    long long slant = 0, end = a < b ? a : b;
    for (long long d = 1; d <= end;) {
        long long x = a / d, y = b / d;
        long long last = a / x < b / y ? a / x : b / y;
        long long t = x * (x + 1) / 2 % MOD, u = y * (y + 1) / 2 % MOD;
        long long first = x * y % MOD * n % MOD * m % MOD;
        long long second = g * ((x * n % MOD * u + y * m % MOD * t) % MOD) % MOD;
        long long third = g * g % MOD * t % MOD * u % MOD;
        slant += first * ((s0[last] - s0[d - 1] + MOD) % MOD) % MOD;
        slant -= second * ((s1[last] - s1[d - 1] + MOD) % MOD) % MOD;
        slant += third * ((s2[last] - s2[d - 1] + MOD) % MOD) % MOD;
        slant = (slant % MOD + MOD) % MOD;
        d = last + 1;
    }
    return (axis + 2 * slant) % MOD;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n, m, k;
        if (scanf("%lld %lld %lld", &n, &m, &k) != 3) return 0;
        printf("%lld\n", count_wires(n, m, k));
    }
    return 0;
}
