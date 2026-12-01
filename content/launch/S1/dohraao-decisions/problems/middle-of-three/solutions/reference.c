#include <stdio.h>

int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    /* a number is in the middle if 1 of the others is below it and the other is above it */
    if ((b < a && a < c) || (c < a && a < b)) {
        printf("%d\n", a);
    } else if ((a < b && b < c) || (c < b && b < a)) {
        printf("%d\n", b);
    } else {
        printf("%d\n", c);
    }
    return 0;
}
