#include <stdio.h>

int main(void) {
    int d, m, y;
    if (scanf("%d %d %d", &d, &m, &y) != 3) return 0;
    int leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    int long31 = m == 1 || m == 3 || m == 5 || m == 7 || m == 8 || m == 10 || m == 12;
    int short30 = m == 4 || m == 6 || m == 9 || m == 11;
    if (m < 1 && m > 12) {     /* && instead of ||: no month is both, so month 13 is never rejected here */
        printf("INVALID\n");
    } else {
        int max_day = 28;
        if (long31) max_day = 31;
        if (short30) max_day = 30;
        if (m == 2 && leap) max_day = 29;
        if (d <= max_day) printf("VALID\n");
        else printf("INVALID\n");
    }
    return 0;
}
