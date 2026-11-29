#include <stdio.h>

/* Return the sum of the divisors of n that are smaller than n.
   Tip: walk the pairs (i, n / i) while i * i <= n; remember n = 1. */
long long proper_divisor_sum(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return "PERFECT", "ABUNDANT" or "DEFICIENT" by comparing proper_divisor_sum(n) with n. */
const char *classify(long long n) {
    /* TODO: your code here */
    return "";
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
