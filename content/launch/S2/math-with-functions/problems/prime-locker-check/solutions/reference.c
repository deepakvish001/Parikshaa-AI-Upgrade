#include <stdio.h>

/* 1 if n is prime, else 0. Divisors come in pairs, so we only try i while i * i <= n. */
int is_prime(long long n) {
    if (n < 2) return 0;
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", is_prime(n) ? "YES" : "NO");
    }
    return 0;
}
