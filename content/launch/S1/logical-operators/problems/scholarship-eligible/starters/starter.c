#include <stdio.h>

int main(void) {
    int m, y, s;
    if (scanf("%d %d %d", &m, &y, &s) != 3) return 0;   /* marks, family income and the sports flag are already read */

    /* yahan likho: print ELIGIBLE if (m >= 85 and y <= 250000) or (s is 1 and m >= 60), else print NOT ELIGIBLE */

    return 0;
}
