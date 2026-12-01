#include <stdio.h>

int main(void) {
    long long a, b;   /* long long: a and b go up to 10^18 */
    if (scanf("%lld %lld", &a, &b) != 2) return 0;   /* a and b are already read */

    /* yahan likho: while b is not 0, replace (a, b) by (b, a % b); then print a with %lld */

    return 0;
}
