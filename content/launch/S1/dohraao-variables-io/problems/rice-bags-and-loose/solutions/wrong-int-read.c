#include <stdio.h>

int main(void) {
    int g, b;                                   /* int cannot hold g up to 10^12 */
    if (scanf("%d %d", &g, &b) != 2) return 0;
    printf("%d %d\n", g / b, g % b);
    return 0;
}
