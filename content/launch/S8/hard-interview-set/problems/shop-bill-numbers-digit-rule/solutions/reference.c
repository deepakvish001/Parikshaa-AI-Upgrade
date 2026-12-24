#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long upto(long long n, int k) {
    if (n == 0) return 0;
    char s[24];
    sprintf(s, "%lld", n);
    int first = s[0] - '0';
    static long long dp[100][10], nw[100][10];
    memset(dp, 0, sizeof(dp));
    for (int d = 1; d < first; d++) dp[d % k][d]++;
    int tight = 1, rest = first % k, last = first;
    for (int i = 1; s[i]; i++) {
        int limit = s[i] - '0';
        memset(nw, 0, sizeof(nw));
        for (int r = 0; r < k; r++)
            for (int a = 0; a < 10; a++) {
                if (!dp[r][a]) continue;
                for (int d = 0; d < 10; d++)
                    if (d != a) nw[(r + d) % k][d] += dp[r][a];
            }
        for (int d = 1; d < 10; d++) nw[d % k][d]++;
        if (tight) {
            for (int d = 0; d < limit; d++)
                if (d != last) nw[(rest + d) % k][d]++;
            tight = limit != last;
            rest = (rest + limit) % k;
            last = limit;
        }
        memcpy(dp, nw, sizeof(dp));
    }
    long long total = tight && rest == 0 ? 1 : 0;
    for (int a = 0; a < 10; a++) total += dp[0][a];
    return total;
}

long long lucky_bills(long long lo, long long hi, int k) {
    return upto(hi, k) - upto(lo - 1, k);
}

int main(void) {
    long long lo, hi;
    int k;
    if (scanf("%lld %lld %d", &lo, &hi, &k) != 3) return 0;
    printf("%lld\n", lucky_bills(lo, hi, k));
    return 0;
}
