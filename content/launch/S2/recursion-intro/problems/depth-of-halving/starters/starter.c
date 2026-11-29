#include <stdio.h>

static int deepest = 0;  /* set this to the frame number of the deepest call (the first call is frame 1) */

/* Return f(n): f(1) = 0, f(n) = 1 + f(n / 2) for even n, 1 + f(n - 1) for odd n > 1.
   level is the number of this frame; call the next one with level + 1. n can be 10^18. */
int steps(long long n, int level) {
    /* TODO: your code here */
    return 0;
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
