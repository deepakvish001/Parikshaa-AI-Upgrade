#include <stdio.h>

/* Return 2 + 4 + ... up to n (0 if there is no even number), using recursion. */
long long even_sum(int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", even_sum(n));
    }
    return 0;
}
