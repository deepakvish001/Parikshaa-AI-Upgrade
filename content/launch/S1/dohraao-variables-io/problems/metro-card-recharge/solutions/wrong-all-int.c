#include <stdio.h>

int main(void) {
    int b, k, r;
    if (scanf("%d %d %d", &b, &k, &r) != 3) return 0;   /* every value in a 32-bit int */
    printf("%d\n", b + k * r);
    return 0;
}
