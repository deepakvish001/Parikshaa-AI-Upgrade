#include <stdio.h>

/* The biggest product is 9^18 = 150094635296999121, which fits in long long. */
long long digit_product(long long n) {
    /* Base case: a one-digit number is its own product. */
    if (n < 10) return n;
    /* Leap of faith: digit_product(n / 10) multiplies all digits but the last one. */
    long long rest = digit_product(n / 10);
    return (n % 10) * rest;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", digit_product(n));
    }
    return 0;
}
