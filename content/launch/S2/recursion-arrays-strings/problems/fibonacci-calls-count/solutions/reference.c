#include <stdio.h>

long long calls = 0;

long long fib(int n) {
    /* Every call counts itself once, base cases included. */
    calls++;
    /* Base case: fib(0) = 0, fib(1) = 1. */
    if (n <= 1) return n;
    /* Leap of faith: both smaller calls return the right value and count their own calls. */
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        calls = 0;
        long long value = fib(n);
        printf("%lld %lld\n", value, calls);
    }
    return 0;
}
