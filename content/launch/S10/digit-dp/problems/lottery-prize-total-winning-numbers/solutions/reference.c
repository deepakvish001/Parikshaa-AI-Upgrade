#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long cnt[20][100], val[20][100];

static long long upto(long long n, int m) {
    char digits[24];
    sprintf(digits, "%lld", n);
    int len = (int)strlen(digits), used = 0;
    long long total = 0, front = 0;
    for (int i = 0; i < len; i++) {
        int r = len - 1 - i;
        long long shift = 1;
        for (int j = 0; j < r; j++) shift = shift * 10 % MOD;
        for (int d = 0; d < digits[i] - '0'; d++) {
            int t = ((-used - d) % m + m) % m;
            total = (total + (front * 10 + d) % MOD * shift % MOD * cnt[r][t] + val[r][t]) % MOD;
        }
        front = (front * 10 + digits[i] - '0') % MOD;
        used += digits[i] - '0';
    }
    if (used % m == 0) total = (total + n % MOD) % MOD;
    return total;
}

/* Returns the total prize of the winning tickets in [lo, hi], modulo 1000000007. */
long long prize_total(long long lo, long long hi, int m) {
    cnt[0][0] = 1;
    long long place = 1;
    for (int r = 1; r < 20; r++) {
        for (int t = 0; t < m; t++)
            for (int d = 0; d < 10; d++) {
                int u = ((t - d) % m + m) % m;
                cnt[r][t] = (cnt[r][t] + cnt[r - 1][u]) % MOD;
                val[r][t] = (val[r][t] + d * place % MOD * cnt[r - 1][u] + val[r - 1][u]) % MOD;
            }
        place = place * 10 % MOD;
    }
    return (upto(hi, m) - upto(lo - 1, m) + MOD) % MOD;
}

int main(void) {
    long long lo, hi;
    int m;
    if (scanf("%lld %lld %d", &lo, &hi, &m) != 3) return 0;
    printf("%lld\n", prize_total(lo, hi, m));
    return 0;
}
