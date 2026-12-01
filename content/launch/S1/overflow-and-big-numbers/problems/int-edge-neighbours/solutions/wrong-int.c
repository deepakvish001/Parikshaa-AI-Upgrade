#include <stdio.h>

int main(void) {
    int x;   /* x fits in int, but x - 1 or x + 1 may not */
    if (scanf("%d", &x) != 1) return 0;
    printf("%d %d\n", x - 1, x + 1);
    return 0;
}
