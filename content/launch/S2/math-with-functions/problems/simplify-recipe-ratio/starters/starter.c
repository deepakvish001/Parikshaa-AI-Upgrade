#include <stdio.h>

/* Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a. */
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
        /* TODO: use gcd_of to bring a:b to lowest terms */
        long long p = a;
        long long q = b;
        printf("%lld:%lld\n", p, q);
    }
    return 0;
}
