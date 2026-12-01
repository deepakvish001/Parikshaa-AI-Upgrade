#include <stdio.h>

int main(void) {
    int x, y;
    if (scanf("%d %d", &x, &y) != 2) return 0;
    int q;
    if (x > 0) {            /* right side: 1 above, 4 below */
        if (y > 0) {
            q = 1;
        } else {
            q = 4;
        }
    } else {                /* left side: 2 above, 3 below */
        if (y > 0) {
            q = 2;
        } else {
            q = 3;
        }
    }
    printf("%d\n", q);
    return 0;
}
