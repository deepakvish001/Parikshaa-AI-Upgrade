#include <stdio.h>

int main(void) {
    int x, lo, hi;
    if (scanf("%d %d %d", &x, &lo, &hi) != 3) return 0;
    if (lo <= x && x <= hi) {    /* both ends are included */
        printf("INSIDE\n");
    } else {
        printf("OUTSIDE\n");
    }
    return 0;
}
