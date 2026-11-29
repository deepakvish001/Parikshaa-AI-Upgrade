#include <stdio.h>

int main(void) {
    int a, b, s;
    if (scanf("%d %d %d", &a, &b, &s) != 3) return 0;   /* the 2 dice and the target total are already read */

    /* yahan likho: count the pairs with 2 loops: x from 1 to a (the first die) and, for each x, y from 1 to b (the second die); add 1 when x + y == s; print the count */

    return 0;
}
