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

/* Divide first, then multiply. The lcm can reach about 10^18, so it is long long. */
long long lcm_of(long long a, long long b) {
    return a / gcd_of(a, b) * b;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        printf("%lld %lld\n", gcd_of(a, b), lcm_of(a, b));
    }
    return 0;
}
