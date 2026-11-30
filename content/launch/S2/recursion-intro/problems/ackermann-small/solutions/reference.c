#include <stdio.h>

int ackermann(int m, int n) {
    /* Rule 1, the base case: A(0, n) = n + 1. */
    if (m == 0) return n + 1;
    /* Rule 2: A(m, 0) = A(m - 1, 1). The first number gets smaller. */
    if (n == 0) return ackermann(m - 1, 1);
    /* Rule 3: A(m, n) = A(m - 1, A(m, n - 1)). First the inner call (same m, smaller n),
       then the outer call (smaller m, with a possibly much bigger second number). */
    int inner = ackermann(m, n - 1);
    return ackermann(m - 1, inner);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int m, n;
        scanf("%d %d", &m, &n);
        printf("%d\n", ackermann(m, n));
    }
    return 0;
}
