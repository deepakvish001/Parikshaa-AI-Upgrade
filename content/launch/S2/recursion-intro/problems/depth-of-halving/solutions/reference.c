#include <stdio.h>

static int deepest = 0;  /* the frame number of the deepest call, set by the base case */

/* level is the number of this frame on the stack: the first call is frame 1. */
int steps(long long n, int level) {
    /* Base case: n is 1, no steps left. This is always the deepest frame of the chain. */
    if (n == 1) {
        deepest = level;
        return 0;
    }
    /* Leap of faith: the call on the next number returns its own steps. This step adds 1. */
    if (n % 2 == 0) return 1 + steps(n / 2, level + 1);
    return 1 + steps(n - 1, level + 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        deepest = 0;
        int f = steps(n, 1);
        printf("%d %d\n", f, deepest);
    }
    return 0;
}
