#include <stdio.h>

int main(void) {
    long long p, q, d;
    if (scanf("%lld %lld %lld", &p, &q, &d) != 3) return 0;   /* price, quantity and discount percent are already read (long long: p * q can pass 2^31 - 1) */

    /* yahan likho: bill = p * q, discount = bill * d / 100 (rounded down), print bill - discount (use %lld) */

    return 0;
}
