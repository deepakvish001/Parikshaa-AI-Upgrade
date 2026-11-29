#include <stdio.h>

/* Return how many numbers from 1 to n divide n exactly.
   Tip: divisors come in pairs (i, n / i); walk i while i * i <= n. */
int count_divisors(long long n) {
    /* TODO: your code here */
    return 0;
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
