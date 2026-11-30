#include <stdio.h>

/* Check 400 first, then 100, then 4. The order matters. */
int is_leap(long long y) {
    if (y % 400 == 0) return 1;
    if (y % 100 == 0) return 0;
    return y % 4 == 0;
}

long long count_leap_years(long long y1, long long y2) {
    long long count = 0;
    for (long long y = y1; y <= y2; y++) {
        if (is_leap(y)) count++;
    }
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long y1, y2;
        scanf("%lld %lld", &y1, &y2);
        printf("%lld\n", count_leap_years(y1, y2));
    }
    return 0;
}
