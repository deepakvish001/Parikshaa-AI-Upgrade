#include <stdio.h>

/* Return the gcd of a and b with Euclid's rule. */
long long gcd_of(long long a, long long b) {
    /* TODO: your code here */
    return 1;
}

/* Return the lcm of a and b. Tip: divide by the gcd first, then multiply. */
long long lcm_of(long long a, long long b) {
    /* TODO: your code here */
    return 0;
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
