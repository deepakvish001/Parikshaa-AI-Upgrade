#include <stdio.h>

/* Return a * b using only addition and recursion (no * operator). */
long long multiply(long long a, int b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a;
        int b;
        scanf("%lld %d", &a, &b);
        printf("%lld\n", multiply(a, b));
    }
    return 0;
}
