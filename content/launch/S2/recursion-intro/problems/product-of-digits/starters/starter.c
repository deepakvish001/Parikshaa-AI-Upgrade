#include <stdio.h>

/* Return the product of the digits of n, using recursion (no loop).
   Base case: n < 10. Recursive case: last digit times digit_product(n / 10). */
long long digit_product(long long n) {
    /* TODO: your code here */
    return 0;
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
