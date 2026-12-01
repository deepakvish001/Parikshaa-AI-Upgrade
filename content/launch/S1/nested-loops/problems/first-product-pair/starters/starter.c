#include <stdio.h>

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;   /* the biggest side and the number of tiles are already read */

    /* yahan likho: for a = 1..n and, inside, b = a..n, look for a * b == t; at the first hit save a and b, set a flag and break; after the inner loop, break the outer loop too if the flag is set; print a b, or NONE */

    return 0;
}
