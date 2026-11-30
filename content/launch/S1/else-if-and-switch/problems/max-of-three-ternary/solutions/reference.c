#include <stdio.h>

int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    /* one nested ternary: decide between a and b first, then compare the winner with c */
    int m = (a > b) ? (a > c ? a : c) : (b > c ? b : c);
    printf("%d\n", m);
    return 0;
}
