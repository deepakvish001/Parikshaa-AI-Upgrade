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

/* One test case: read three gaps, print the first time all three buses leave together. */
void solve(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return;
    printf("%lld\n", lcm_of(lcm_of(a, b), c));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        solve();
    }
    return 0;
}
