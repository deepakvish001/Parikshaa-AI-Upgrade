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

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* g is the gcd of the rods read so far. gcd_of(0, x) = x, so 0 is a safe start. */
    long long g = 0;
    for (int k = 0; k < n; k++) {
        long long length;
        scanf("%lld", &length);
        g = gcd_of(g, length);
    }
    printf("%lld\n", g);
    return 0;
}
