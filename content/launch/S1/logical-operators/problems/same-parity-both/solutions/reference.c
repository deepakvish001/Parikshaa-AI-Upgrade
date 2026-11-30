#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    /* != 0 (not == 1) for odd: in C, -7 % 2 is -1 */
    if ((a % 2 == 0 && b % 2 == 0) || (a % 2 != 0 && b % 2 != 0)) {
        printf("SAME\n");
    } else {
        printf("DIFFERENT\n");
    }
    return 0;
}
