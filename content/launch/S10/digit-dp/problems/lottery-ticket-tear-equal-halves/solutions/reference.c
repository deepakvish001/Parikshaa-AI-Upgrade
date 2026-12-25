#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long exact[19][172], need[82][19][82];

static long long below(long long n) {
    char digits[24];
    sprintf(digits, "%lld", n);
    int len = (int)strlen(digits);
    long long total = 0;
    for (int h = 1; h <= 81; h++) {
        int used = 0, cut = 0;
        for (int i = 0; i < len; i++) {
            int r = len - 1 - i;
            for (int d = 0; d < digits[i] - '0'; d++) {
                int s = used + d;
                if (cut || s == h) {
                    if (s <= 2 * h) total += exact[r][2 * h - s];
                } else if (s < h) {
                    total += need[h][r][h - s];
                }
            }
            used += digits[i] - '0';
            cut = cut || used == h;
            if (used > 2 * h || (used > h && !cut)) break;
        }
    }
    return total;
}

/* Returns how many tickets in [lo, hi] are tearable. */
long long tearable(long long lo, long long hi) {
    exact[0][0] = 1;
    for (int r = 1; r < 19; r++)
        for (int t = 0; t <= 9 * r; t++)
            for (int d = 0; d <= 9 && d <= t; d++) exact[r][t] += exact[r - 1][t - d];
    for (int h = 1; h <= 81; h++)
        for (int r = 1; r < 19; r++)
            for (int a = 1; a <= h; a++) {
                long long s = a <= 9 ? exact[r - 1][h] : 0;
                for (int d = 0; d <= 9 && d < a; d++) s += need[h][r - 1][a - d];
                need[h][r][a] = s;
            }
    return below(hi + 1) - below(lo);
}

int main(void) {
    long long lo, hi;
    if (scanf("%lld %lld", &lo, &hi) != 2) return 0;
    printf("%lld\n", tearable(lo, hi));
    return 0;
}
