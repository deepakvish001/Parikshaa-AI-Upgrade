#include <stdio.h>

int main(void) {
    long long n;   /* long long: the numbers in the chain can pass 2147483647 */
    if (scanf("%lld", &n) != 1) return 0;   /* n is already read */

    /* yahan likho: while n is not 1, halve it if it is even, else make it 3 * n + 1, and count each move;
       then print the count */

    return 0;
}
