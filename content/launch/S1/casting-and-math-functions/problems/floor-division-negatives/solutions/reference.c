#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int r = (a % b + b) % b;     /* the remainder moved into 0..b-1, even when a is negative */
    int q = (a - r) / b;         /* a - r is an exact multiple of b, so this division cuts nothing */
    printf("%d\n", q);
    return 0;
}
