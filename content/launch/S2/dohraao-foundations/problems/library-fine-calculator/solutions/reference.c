#include <stdio.h>

#define FREE_DAYS 14
#define CHEAP_DAYS 16

static const int MONTH_DAYS[12] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};

static int is_leap(int y) {
    return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0);
}

/* The number of days from 01-01-2000 to dd-mm-yyyy. */
static int day_number(int dd, int mm, int yyyy) {
    int days = 0;
    for (int y = 2000; y < yyyy; y++) days += is_leap(y) ? 366 : 365;
    for (int m = 1; m < mm; m++) {
        days += MONTH_DAYS[m - 1];
        if (m == 2 && is_leap(yyyy)) days += 1;
    }
    return days + dd - 1;
}

static int fine_for(int borrowed) {
    int late = borrowed - FREE_DAYS;
    if (late <= 0) return 0;
    int cheap = late < CHEAP_DAYS ? late : CHEAP_DAYS;
    return 2 * cheap + 5 * (late - cheap);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int d1, m1, y1, d2, m2, y2;
        scanf("%d-%d-%d %d-%d-%d", &d1, &m1, &y1, &d2, &m2, &y2);
        int borrowed = day_number(d2, m2, y2) - day_number(d1, m1, y1);
        printf("%d\n", fine_for(borrowed));
    }
    return 0;
}
