#include <stdio.h>

/* Divisors come in pairs (i, n / i) with i <= sqrt(n). i is long long, so i * i never overflows. */
int count_divisors(long long n) {
    int count = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) count += (i * i == n) ? 1 : 2;
    }
    return count;
}

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    printf("%d\n", count_divisors(n));
    return 0;
}
