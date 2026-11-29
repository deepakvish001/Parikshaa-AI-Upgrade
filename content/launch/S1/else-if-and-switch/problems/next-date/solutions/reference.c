#include <stdio.h>

int main(void) {
    int d, m, y;
    if (scanf("%d %d %d", &d, &m, &y) != 3) return 0;
    int leap = (y % 4 == 0 && y % 100 != 0) || y % 400 == 0;
    int max_day = 0;
    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            max_day = 31;
            break;
        case 4: case 6: case 9: case 11:
            max_day = 30;
            break;
        case 2:
            max_day = leap ? 29 : 28;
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
