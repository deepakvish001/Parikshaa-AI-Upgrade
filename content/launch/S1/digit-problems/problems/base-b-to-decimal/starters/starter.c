#include <stdio.h>

int main(void) {
    long long b, x;
    if (scanf("%lld %lld", &b, &x) != 2) return 0;   /* the base b and the number x (its digits are the digits written in base b) are already read (64-bit: x can have 18 digits) */

    /* yahan likho: turn x into base 10: take digits from the right with % 10, add digit * place, and multiply place by b each round; print the value */

    return 0;
}
