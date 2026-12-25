#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns a + b without using + or - . */
int add_fares(int a, int b) {
    unsigned x = (unsigned)a, y = (unsigned)b;
    while (y != 0) {
        unsigned carry = (x & y) << 1;
        x ^= y;
        y = carry;
    }
    return (int)x;
}

int main(void) {
    int t, a, b;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%d %d", &a, &b) != 2) break;
        printf("%d\n", add_fares(a, b));
    }
    return 0;
}
