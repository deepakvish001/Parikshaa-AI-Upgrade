#include <stdio.h>

int main(void) {
    int a, b, c, d;
    if (scanf("%d %d %d %d", &a, &b, &c, &d) != 4) return 0;
    a = d;
    d = a;    /* the old a is already gone */
    b = c;
    c = b;    /* the old b is already gone */
    printf("%d %d %d %d\n", a, b, c, d);
    return 0;
}
