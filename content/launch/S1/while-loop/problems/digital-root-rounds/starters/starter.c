#include <stdio.h>

int main(void) {
    long long n;   /* long long: n goes up to 10^18 */
    if (scanf("%lld", &n) != 1) return 0;   /* n is already read */

    /* yahan likho: while n has 2 or more digits (n >= 10), replace n by the sum of its digits
       (an inner while loop) and count the round; then print the rounds and the final digit */

    return 0;
}
