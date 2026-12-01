#include <stdio.h>

/* Return 1 + 2 + ... + n, using recursion (no loop).
   Base case: n == 0. Recursive case: use sum_to(n - 1). */
int sum_to(int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%d\n", sum_to(n));
    }
    return 0;
}
