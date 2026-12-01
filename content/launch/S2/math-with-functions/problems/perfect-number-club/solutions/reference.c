#include <stdio.h>

/* Sum of the divisors of n that are smaller than n. */
long long proper_divisor_sum(long long n) {
    if (n == 1) return 0;
    long long total = 1; /* every n > 1 has the divisor 1; n itself is never added */
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            long long partner = n / i;
            if (i == partner) total += i;
            else total += i + partner;
        }
    }
    return total;
}

const char *classify(long long n) {
    long long s = proper_divisor_sum(n);
    if (s == n) return "PERFECT";
    if (s > n) return "ABUNDANT";
    return "DEFICIENT";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", classify(n));
    }
    return 0;
}
