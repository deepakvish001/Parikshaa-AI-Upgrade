#include <stdio.h>

int main(void) {
    int c, p, s;
    if (scanf("%d %d %d", &c, &p, &s) != 3) return 0;
    int sales = c * p;          /* at most 10^5 * 100 = 10^7: fits in int */
    int closing = s + sales;    /* at most 10^6 + 10^7: still fits */
    printf("%d %d\n", sales, closing);
    return 0;
}
