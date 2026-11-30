#include <stdio.h>

int main(void) {
    int a, b, c, t;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    if (a > b) { t = a; a = b; b = t; }   /* now a <= b */
    if (b > c) { t = b; b = c; c = t; }   /* now c is the biggest */
    if (a > b) { t = a; a = b; b = t; }   /* the new b may be smaller than a: fix the first 2 again */
    printf("%d %d %d\n", a, b, c);
    return 0;
}
