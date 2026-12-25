#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long upto(long long limit, long long dd, int want) {
    static long long dp[2][21][2], nw[2][21][2];
    memset(dp, 0, sizeof dp);
    dp[0][0][0] = 1;
    long long nn = limit;
    for (int pos = 0; pos < 19; pos++) {
        int add = dd % 10, top = nn % 10;
        dd /= 10;
        nn /= 10;
        memset(nw, 0, sizeof nw);
        for (int carry = 0; carry < 2; carry++)
            for (int used = 0; used <= want; used++)
                for (int over = 0; over < 2; over++) {
                    long long ways = dp[carry][used][over];
                    if (!ways) continue;
                    for (int digit = 0; digit < 10; digit++) {
                        int out = digit + add + carry >= 10;
                        if (used + out > want) continue;
                        int bigger = digit == top ? over : digit > top;
                        nw[out][used + out][bigger] += ways;
                    }
                }
        memcpy(dp, nw, sizeof dp);
    }
    return dp[0][want][0] + dp[1][want][0];
}
/* Returns how many x in [L, R] have digitsum(x + D) - digitsum(x) == T. */
long long count_readings(long long L, long long R, long long D, int T) {
    int gap = -T;
    for (long long v = D; v > 0; v /= 10) gap += v % 10;
    if (gap < 0 || gap % 9 != 0 || gap / 9 > 19) return 0;
    return upto(R, D, gap / 9) - upto(L - 1, D, gap / 9);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long L, R, D;
        int T;
        scanf("%lld %lld %lld %d", &L, &R, &D, &T);
        printf("%lld\n", count_readings(L, R, D, T));
    }
    return 0;
}
