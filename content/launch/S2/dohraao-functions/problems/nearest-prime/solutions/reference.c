#include <stdio.h>

/* 0, 1 and negative numbers are not prime. 2 is the only even prime.
   After that only odd i can divide an odd n, and we stop when i * i > n. */
int is_prime(long long n) {
    if (n < 2) return 0;
    if (n % 2 == 0) return n == 2;
    for (long long i = 3; i * i <= n; i += 2) {
        if (n % i == 0) return 0;
    }
    return 1;
}

/* If n is prime, n is the answer. Otherwise grow the distance d = 1, 2, ...
   and at each d look below first, then above: the first prime we meet is
   the closest, and on a tie the smaller one wins. */
long long nearest_prime(long long n) {
    if (is_prime(n)) return n;
    for (long long d = 1;; d++) {
        if (is_prime(n - d)) return n - d;
        if (is_prime(n + d)) return n + d;
    }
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
