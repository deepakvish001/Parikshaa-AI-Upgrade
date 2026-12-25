#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int price_of(const int* cost, long long value) {
    int total = 0;
    while (value) { total += cost[value % 10]; value /= 10; }
    return total;
}

static long long up_to(const int* cost, long long limit, long long k) {
    static long long dp[4][343], after[4][343];
    memset(dp, 0, sizeof dp);
    dp[1][171] = 1;
    long long found = 0;
    while (limit) {
        int top = limit % 10, add = k % 10;
        limit /= 10;
        k /= 10;
        memset(after, 0, sizeof after);
        for (int state = 0; state < 4; state++) {
            int carry = state / 2, fits = state % 2;
            for (int digit = 0; digit < 10; digit++) {
                int total = digit + add + carry;
                int over = total >= 10;
                int still = digit < top || (digit == top && fits);
                int delta = cost[total - 10 * over] - cost[digit];
                int ends_here = digit > 0 && (limit > 0 || still);
                int tail = ends_here ? price_of(cost, k + over) : 0;
                for (int diff = 0; diff < 343; diff++) {
                    long long ways = dp[state][diff];
                    if (!ways) continue;
                    after[over * 2 + still][diff + delta] += ways;
                    if (ends_here && diff + delta + tail < 171) found += ways;
                }
            }
        }
        memcpy(dp, after, sizeof dp);
    }
    return found;
}

/* cost[d] is the price of digit d. Count x in lo..hi with price(x + k) < price(x). */
long long cheaper_boats(const int* cost, long long lo, long long hi, long long k) {
    return up_to(cost, hi, k) - up_to(cost, lo - 1, k);
}

int main(void) {
    int cost[10];
    for (int i = 0; i < 10; i++) if (scanf("%d", &cost[i]) != 1) return 0;
    long long lo, hi, k;
    if (scanf("%lld %lld %lld", &lo, &hi, &k) != 3) return 0;
    printf("%lld\n", cheaper_boats(cost, lo, hi, k));
    return 0;
}
