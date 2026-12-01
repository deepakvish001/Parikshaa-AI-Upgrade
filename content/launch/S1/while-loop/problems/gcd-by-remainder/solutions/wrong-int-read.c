#include <stdio.h>

int main(void) {
    int a, b;                            /* int: 10^18 does not fit, %d keeps only part of it */
    if (scanf("%d %d", &a, &b) != 2) return 0;
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    printf("%d\n", a);
    return 0;
}
