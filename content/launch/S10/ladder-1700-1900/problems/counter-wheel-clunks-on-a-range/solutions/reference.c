#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* count x in [0, limit] whose addition with k has exactly c carries */
long long upto(long long limit, long long k, int c) {
    if (limit < 0) return 0;
    long long ways[2][20][2];
    long long next[2][20][2];
    memset(ways, 0, sizeof ways);
    ways[0][0][0] = 1;
    for (long long a = limit, b = k; a > 0 || b > 0; a /= 10, b /= 10) {
        int top = a % 10, add = b % 10;
        memset(next, 0, sizeof next);
        for (int carry = 0; carry < 2; carry++)
            for (int used = 0; used < 20; used++)
                for (int big = 0; big < 2; big++) {
                    long long w = ways[carry][used][big];
                    if (w == 0) continue;
                    for (int d = 0; d < 10; d++) {
                        int out = d + add + carry >= 10;
                        int now = d == top ? big : (d > top);
                        next[out][used + out][now] += w;
                    }
                }
        memcpy(ways, next, sizeof ways);
    }
    return ways[0][c][0] + ways[1][c][0];
}

long long count_readings(long long low, long long high, long long k, int c) {
    return upto(high, k, c) - upto(low - 1, k, c);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long low, high, k;
        int c;
        if (scanf("%lld %lld %lld %d", &low, &high, &k, &c) != 4) return 0;
        printf("%lld\n", count_readings(low, high, k, c));
    }
    return 0;
}
