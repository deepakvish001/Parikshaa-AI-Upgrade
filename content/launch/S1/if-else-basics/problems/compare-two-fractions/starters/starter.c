#include <stdio.h>

int main(void) {
    long long a, b, c, d;
    if (scanf("%lld %lld %lld %lld", &a, &b, &c, &d) != 4) return 0;   /* the 2 lots are already read: a rupees for b grams, c rupees for d grams */

    /* yahan likho: compare a * d with c * b (64-bit) and print FIRST, SECOND or EQUAL */

    return 0;
}
