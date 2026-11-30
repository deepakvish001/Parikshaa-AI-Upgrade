#include <stdio.h>

/* Return how many zeros are at the end of n! (n factorial). */
long long trailing_zeros(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", trailing_zeros(n));
    }
    return 0;
}
