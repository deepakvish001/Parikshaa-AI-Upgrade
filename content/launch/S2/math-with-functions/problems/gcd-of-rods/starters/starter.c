#include <stdio.h>

/* Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a. */
long long gcd_of(long long a, long long b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long g = 0; /* the gcd of the rods read so far */
    for (int k = 0; k < n; k++) {
        long long length;
        scanf("%lld", &length);
        /* TODO: update g with this rod, using gcd_of */
    }
    printf("%lld\n", g);
    return 0;
}
