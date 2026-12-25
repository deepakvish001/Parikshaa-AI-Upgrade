#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* Writes the coupons to pull (or -1) into need and the number of largest dull sets into ways_out. */
void coupon_draw(long long n, long long m, long long* need, long long* ways_out) {
    long long full = n / m, rest = n % m;
    long long size = 0, ways = 1;
    if (full > 0) {
        size = 1;
        ways = full % MOD;
    }
    for (long long r = 1; 2 * r < m; r++) {
        long long a = full + (r <= rest ? 1 : 0);
        long long b = full + (m - r <= rest ? 1 : 0);
        size += a > b ? a : b;
        if (a == b && a > 0) ways = ways * 2 % MOD;
    }
    if (m % 2 == 0) {
        long long middle = full + (m / 2 <= rest ? 1 : 0);
        if (middle > 0) {
            size += 1;
            ways = ways * (middle % MOD) % MOD;
        }
    }
    *need = size == n ? -1 : size + 1;
    *ways_out = ways;
}

int main(void) {
    long long n, m, need, ways;
    if (scanf("%lld %lld", &n, &m) != 2) return 0;
    coupon_draw(n, m, &need, &ways);
    printf("%lld %lld\n", need, ways);
    return 0;
}
