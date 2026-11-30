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

/* Divide first, then multiply. The answer can reach about 10^18, so everything is long long. */
long long lcm_of(long long a, long long b) {
    return a / gcd_of(a, b) * b;
}

/* One test case: three gaps in, one time out. */
void solve(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return;
    long long ab = lcm_of(a, b);
    printf("%lld\n", lcm_of(ab, c));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        solve();
    }
    return 0;
}
