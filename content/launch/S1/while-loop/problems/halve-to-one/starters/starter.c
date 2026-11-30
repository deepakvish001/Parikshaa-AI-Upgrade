#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the number n is already read (up to 10^18, so long long) */

    /* yahan likho: while n is bigger than 1, replace n by n / 2 and count the step; then print the count */

    return 0;
}
