#include <stdio.h>

#define MOD 1000000007LL

long long tree_cost(long long a, long long b, int c, long long n) {
    /* Base case: a task of size 0 costs nothing and splits no further. */
    if (n == 0) return 0;
    /* Work at this level: n^c modulo MOD. Reduce n first: (n % MOD)^2 < 1.0e18 fits in long long. */
    long long r = n % MOD;
    long long here = 1;
    for (int i = 0; i < c; i++) here = here * r % MOD;
    /* Leap of faith: all a children have the same size n / b, so one call gives the cost of each. */
    long long rest = tree_cost(a, b, c, n / b);
    return (here + a * rest) % MOD;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, n;
        int c;
        scanf("%lld %lld %d %lld", &a, &b, &c, &n);
        printf("%lld\n", tree_cost(a, b, c, n));
    }
    return 0;
}
