#include <stdio.h>

/* Running minimum with strict comparisons: earliest buy day, then earliest sell day. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long low = 0, best = 0;
    int low_day = 1, buy = 0, sell = 0;
    for (int day = 1; day <= n; day++) {
        long long p;
        if (scanf("%lld", &p) != 1) return 0;
        if (day == 1) low = p;
        if (p - low > best) {
            best = p - low;
            buy = low_day;
            sell = day;
        }
        if (p < low) {
            low = p;
            low_day = day;
        }
    }
    printf("%lld %d %d\n", best, buy, sell);
    return 0;
}
