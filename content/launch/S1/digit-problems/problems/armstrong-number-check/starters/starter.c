#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the club number is already read */

    /* yahan likho: count the digits k of n on a copy; then, on a fresh copy, add each digit to the power k (multiply in a loop, no pow); keep the total in a long long; print YES if it equals n, else NO */

    return 0;
}
