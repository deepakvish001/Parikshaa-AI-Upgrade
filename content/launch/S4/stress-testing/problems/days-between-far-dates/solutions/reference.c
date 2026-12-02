#include <stdio.h>
#include <stdlib.h>

/* CUM[m] = days in the months before month m of a year that is not leap */
static const long long CUM[13] = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

static int is_leap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

/* day 1 is 1 January of year 1; p full years come before year y */
static long long day_number(long long d, int m, long long y) {
    long long p = y - 1;
    long long n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
    if (m > 2 && is_leap(y)) n += 1;
    return n;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 24 + 1);
    size_t len = 0;
    while (q--) {
        long long d1, y1, d2, y2;
        int m1, m2;
        scanf("%lld %d %lld %lld %d %lld", &d1, &m1, &y1, &d2, &m2, &y2);
        long long diff = day_number(d2, m2, y2) - day_number(d1, m1, y1);
        if (diff < 0) diff = -diff;
        len += (size_t)sprintf(out + len, "%lld\n", diff);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
