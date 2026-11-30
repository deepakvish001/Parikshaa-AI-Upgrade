#include <stdio.h>

/* Return the greatest common divisor of a and b. */
long long gcd_of(long long a, long long b) {
    /* TODO: your code here */
    return 1;
}

/* Return the least common multiple of a and b. Tip: use gcd_of. */
long long lcm_of(long long a, long long b) {
    /* TODO: your code here */
    return 0;
}

/* Return the lcm of all numbers 1, 2, ..., n. Tip: use lcm_of. */
long long lcm_one_to(int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", lcm_one_to(n));
    }
    return 0;
}
