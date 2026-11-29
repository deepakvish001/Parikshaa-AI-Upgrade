#include <stdio.h>

/* Return n! = 1 * 2 * ... * n. Remember that 0! = 1.
   20! needs a long long. */
long long factorial(int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", factorial(n));
    }
    return 0;
}
