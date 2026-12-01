#include <stdio.h>

long long ways(int n) {
    /* Base case 1: the last shot went past the target, so this order is impossible. */
    if (n < 0) return 0;
    /* Base case 2: exactly 0 runs left. Stopping here is one finished order. */
    if (n == 0) return 1;
    /* Leap of faith: each call below already counts the orders for fewer runs.
       The first ball is 1, 2 or 4; the rest of the innings is a smaller problem. */
    return ways(n - 1) + ways(n - 2) + ways(n - 4);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", ways(n));
    }
    return 0;
}
