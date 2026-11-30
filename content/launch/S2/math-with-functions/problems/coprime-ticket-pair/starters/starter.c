#include <stdio.h>

/* Return the greatest common divisor of a and b.
   Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a. */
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
        printf("%s\n", gcd_of(a, b) == 1 ? "YES" : "NO");
    }
    return 0;
}
