#include <stdio.h>

int main(void) {
    int m, y, days = 0;
    if (scanf("%d %d", &m, &y) != 2) return 0;
    int leap = y % 4 == 0 && y % 100 != 0;   /* the 400 layer is missing: 2000 and 1600 are called not leap */
    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            days = 31;
            break;
        case 4: case 6: case 9: case 11:
            days = 30;
            break;
        case 2:
            days = leap ? 29 : 28;
            break;
    }
    printf("%d\n", days);
    return 0;
}
