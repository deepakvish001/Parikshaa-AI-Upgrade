#include <stdio.h>

/* Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a. */
long long gcd_of(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

/* Divide BOTH sides by the same gcd. gcd(0, q) = q, so 0/q becomes 0/1. */
void print_lowest(long long p, long long q) {
    long long g = gcd_of(p, q);
    printf("%lld/%lld\n", p / g, q / g);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p, q;
        scanf("%lld %lld", &p, &q);
        print_lowest(p, q);
    }
    return 0;
}
