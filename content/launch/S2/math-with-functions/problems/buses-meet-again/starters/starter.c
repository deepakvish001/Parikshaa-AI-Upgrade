#include <stdio.h>

/* Return the greatest common divisor of a and b (Euclid). */
long long gcd_of(long long a, long long b) {
    /* TODO: your code here */
    return 1;
}

/* Return the least common multiple of a and b.
   Tip: divide first, then multiply: a / gcd_of(a, b) * b. */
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
        printf("%lld\n", lcm_of(a, b));
    }
    return 0;
}
