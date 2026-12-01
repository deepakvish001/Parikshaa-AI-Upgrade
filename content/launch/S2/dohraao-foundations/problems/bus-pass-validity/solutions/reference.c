#include <stdio.h>

static const int DAYS[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
static int year_start[101]; /* year_start[k] = days before 1 January of year 2000 + k */

int is_leap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }

int days_in_month(int m, int y) {
    if (m == 2 && is_leap(y)) return 29;
    return DAYS[m];
}

/* The position of a date counted from 1 January 2000, which is day 1. */
int day_number(int d, int m, int y) {
    int total = year_start[y - 2000];
    for (int month = 1; month < m; month++) total += days_in_month(month, y);
    return total + d;
}

int main(void) {
    for (int k = 1; k <= 100; k++) year_start[k] = year_start[k - 1] + (is_leap(2000 + k - 1) ? 366 : 365);
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int d1, m1, y1, d2, m2, y2;
        scanf("%d-%d-%d %d-%d-%d", &d1, &m1, &y1, &d2, &m2, &y2);
        int gap = day_number(d2, m2, y2) - day_number(d1, m1, y1);
        puts(gap <= 30 ? "VALID" : "EXPIRED");
    }
    return 0;
}
