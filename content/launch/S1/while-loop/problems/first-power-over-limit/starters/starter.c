#include <stdio.h>

int main(void) {
    long long a, L;   /* long long: L goes up to 10^18 */
    if (scanf("%lld %lld", &a, &L) != 2) return 0;   /* a and L are already read */

    /* yahan likho: start with k = 1 and p = a (p is a^k); with a while loop, find the smallest k with
       a^k > L; check p <= L / a before you multiply, so p * a can never overflow; then print k */

    return 0;
}
