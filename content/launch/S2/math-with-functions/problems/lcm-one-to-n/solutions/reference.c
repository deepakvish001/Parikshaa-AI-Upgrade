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

/* Divide first, then multiply, so the middle value never passes the answer. */
long long lcm_of(long long a, long long b) {
    return a / gcd_of(a, b) * b;
}

long long lcm_one_to(int n) {
    long long ans = 1;
    for (int i = 2; i <= n; i++) ans = lcm_of(ans, i);
    return ans;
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
