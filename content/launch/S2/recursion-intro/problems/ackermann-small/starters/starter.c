#include <stdio.h>

/* Return A(m, n) using the three rules:
     A(0, n) = n + 1;  A(m, 0) = A(m - 1, 1);  A(m, n) = A(m - 1, A(m, n - 1)). */
int ackermann(int m, int n) {
    /* TODO: your code here */
    return 0;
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
