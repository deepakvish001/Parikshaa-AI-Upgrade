#include <stdio.h>

int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;   /* the 3 stall results are already read */

    /* yahan likho: keep a running best (start with a, then check b, then c) using only if, and print it */

    return 0;
}
