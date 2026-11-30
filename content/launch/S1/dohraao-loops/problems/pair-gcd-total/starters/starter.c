#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the largest room side is already read */

    /* yahan likho: loop i from 1 to n, and inside it j from i + 1 to n; copy i and j into a and b, run Euclid's loop (r = a % b, a = b, b = r until b is 0), add a to a long long total, and print the total after both loops with %lld */

    return 0;
}
