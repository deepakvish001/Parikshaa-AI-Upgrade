#include <stdio.h>

/* Return 1 if n is prime, 0 otherwise. */
int is_prime(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return the prime closest to n; on a tie, the smaller one.
   Tip: try distances d = 0, 1, 2, ... and look below before above. */
long long nearest_prime(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", nearest_prime(n));
    }
    return 0;
}
