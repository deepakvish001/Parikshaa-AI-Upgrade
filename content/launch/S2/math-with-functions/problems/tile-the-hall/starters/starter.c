#include <stdio.h>

/* Return the greatest common divisor of a and b.
   Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b) and gcd(a, 0) = a. */
long long gcd_of(long long a, long long b) {
    /* TODO: your code here */
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        long long side = gcd_of(a, b);
        long long count = (a / side) * (b / side);
        printf("%lld %lld\n", side, count);
    }
    return 0;
}
