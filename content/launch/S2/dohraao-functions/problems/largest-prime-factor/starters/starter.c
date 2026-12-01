#include <stdio.h>

/* Return the largest prime that divides n (n >= 2).
   Tip: divide out each factor while i * i <= n, then look at what is left. */
long long largest_prime_factor(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", largest_prime_factor(n));
    }
    return 0;
}
