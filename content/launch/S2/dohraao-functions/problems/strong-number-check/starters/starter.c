#include <stdio.h>

/* Return d! = 1 * 2 * ... * d. Remember: 0! is 1. */
long long factorial(int d) {
    /* TODO: your code here */
    return 0;
}

/* Return the sum of factorial(digit) over every digit of n. */
long long digit_factorial_sum(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return 1 if digit_factorial_sum(n) equals n, else 0. */
int is_strong(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", is_strong(n) ? "YES" : "NO");
    }
    return 0;
}
