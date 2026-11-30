#include <stdio.h>

long long gcd_of(long long a, long long b) {
    /* Base case: gcd(a, 0) = a. */
    if (b == 0) return a;
    /* Euclid's rule: gcd(a, b) = gcd(b, a % b). The second number gets smaller. */
    long long r = a % b;
    return gcd_of(b, r);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        printf("%lld\n", gcd_of(a, b));
    }
    return 0;
}
