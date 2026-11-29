#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number of saplings is already read */

    /* yahan likho: try p = 2, 3, ... up to n / 2 with q = n - p; test p with a flag (break at its first divisor, d * d <= p), continue if p is not prime, then test q the same way; break the outer loop when both are prime; print p and q */

    return 0;
}
