#include <stdio.h>

/* Divisors come in pairs (i, n / i). Walk i while i * i <= n. */
int count_divisors(long long n) {
    int count = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            long long partner = n / i;
            if (i == partner) count += 1;
            else count += 2;
        }
    }
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%d\n", count_divisors(n));
    }
    return 0;
}
