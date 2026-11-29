#include <stdio.h>

long long calls = 0;

/* Return fib(n) with plain recursion: fib(n - 1) + fib(n - 2).
   Add 1 to calls every time fib is called (base cases too).
   Base case: fib(0) = 0, fib(1) = 1. */
long long fib(int n) {
    /* TODO: your code here */
    return 0;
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
