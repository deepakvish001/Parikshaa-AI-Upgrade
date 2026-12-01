#include <stdio.h>

/* 400-year jump (146097 days), then at most 400 years and 12 months. */
static const char *NAMES[7] = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};
static const int MONTH[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

static int is_leap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }
static int month_len(int m, long long y) { return (m == 2 && is_leap(y)) ? 29 : MONTH[m]; }
static int year_len(long long y) { return is_leap(y) ? 366 : 365; }

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long day, y, d;
        int mon;
        if (scanf("%lld %d %lld %lld", &day, &mon, &y, &d) != 4) return 0;
        long long off = day - 1;
        for (int m = 1; m < mon; m++) off += month_len(m, y);
        long long p = y - 1;
        long long before = 365 * (y - 1900) + (p / 4 - p / 100 + p / 400) - (1899 / 4 - 1899 / 100 + 1899 / 400);
        int wd = (int)((before + off + d) % 7);
        long long rest = off + d;
        y += 400 * (rest / 146097);
        rest %= 146097;
        while (rest >= year_len(y)) {
            rest -= year_len(y);
            y++;
        }
        int m = 1;
        while (rest >= month_len(m, y)) {
            rest -= month_len(m, y);
            m++;
        }
        printf("%lld %d %lld %s\n", rest + 1, m, y, NAMES[wd]);
    }
    return 0;
}
