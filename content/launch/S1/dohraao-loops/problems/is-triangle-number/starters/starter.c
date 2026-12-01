#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the number of oranges is already read (64-bit: it can be 10^12) */

    /* yahan likho: add k = 1, 2, 3, ... to a 64-bit total while the total is less than n; then print YES and k if the total equals n, else print NO */

    return 0;
}
