#include <stdio.h>

/* Return 1 if y is a leap year, else 0 (rules: 400, then 100, then 4). */
int is_leap(long long y) {
    /* TODO: your code here */
    return 0;
}

/* Return how many years from y1 to y2 (both included) are leap years. Tip: use is_leap. */
long long count_leap_years(long long y1, long long y2) {
    /* TODO: your code here */
    return 0;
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
