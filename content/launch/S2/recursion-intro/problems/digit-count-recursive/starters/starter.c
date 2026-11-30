#include <stdio.h>

/* Return the number of digits of n (0 has 1 digit), using recursion (no loop).
   Base case: n < 10. Recursive case: use digit_count(n / 10). */
int digit_count(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%d\n", digit_count(n));
    }
    return 0;
}
