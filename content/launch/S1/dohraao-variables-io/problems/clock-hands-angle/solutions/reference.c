#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int h, m;
    if (scanf("%d %d", &h, &m) != 2) return 0;
    int x = abs(60 * (h % 12) - 11 * m);              /* the gap in half-degrees */
    int y = 720 - x;                                  /* the gap the other way round */
    int angle2 = (x + y - abs(x - y)) / 2;            /* the smaller of x and y, without if */
    printf("%d.%d\n", angle2 / 2, angle2 % 2 * 5);
    return 0;
}
