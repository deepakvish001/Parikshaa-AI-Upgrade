#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the longest side allowed is already read */

    /* yahan likho: for each a from 1 to n and each b from a + 1 to n, let s = a * a + b * b; break the inner loop once s > n * n; else find c = the whole square root of s (sqrt, then fix it up by 1 if needed) and add 1 to a counter when c * c == s; print the counter */

    return 0;
}
