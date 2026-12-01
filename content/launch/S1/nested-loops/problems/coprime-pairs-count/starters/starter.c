#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number of gears is already read */

    /* yahan likho: loop i from 1 to n, and inside it j from i + 1 to n; copy i and j into new variables a and b, run Euclid's loop (r = a % b, a = b, b = r until b is 0), and count the pair when a ends as 1; print the count */

    return 0;
}
