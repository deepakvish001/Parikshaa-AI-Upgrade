#include <stdio.h>

/* Return gcd(a, b) with Euclid's rule, using recursion (no loop).
   Base case: gcd(a, 0) = a. Recursive case: gcd(a, b) = gcd(b, a % b). */
long long gcd_of(long long a, long long b) {
    /* TODO: your code here */
    return 0;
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
