#include <stdio.h>

/* Return the number of 1 x 1 tiles on a square plot with side x.
   The answer can be up to 10^18, so it must be long long. */
long long square(long long x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        printf("%lld\n", square(a) + square(b));
    }
    return 0;
}
