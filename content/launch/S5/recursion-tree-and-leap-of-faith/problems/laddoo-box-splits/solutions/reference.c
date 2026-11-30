#include <stdio.h>

long long count_boxes(long long n) {
    /* Base case: a box of 1 laddoo is not split. It is the only box. */
    if (n == 1) return 1;
    /* Leap of faith: count_boxes(a) = 2a - 1 and count_boxes(b) = 2b - 1 for the two halves.
       1 + (2a - 1) + (2b - 1) = 2(a + b) - 1 = 2n - 1. It can reach 3999999999, so long long. */
    return 2 * n - 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", count_boxes(n));
    }
    return 0;
}
