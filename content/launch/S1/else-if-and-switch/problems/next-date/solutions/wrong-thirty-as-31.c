#include <stdio.h>

int main(void) {
    int d, m, y;
    if (scanf("%d %d %d", &d, &m, &y) != 3) return 0;
    int leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    int max_day;
    switch (m) {
        case 2:
            max_day = leap ? 29 : 28;
            break;
        default:               /* the group 4, 6, 9, 11 is missing, so those months get 31 days too */
            max_day = 31;
            break;
    }
    if (d < max_day) {
        d = d + 1;
    } else {
        d = 1;
        if (m == 12) {
            m = 1;
            y = y + 1;
        } else {
            m = m + 1;
        }
    }
    printf("%d %d %d\n", d, m, y);
    return 0;
}
