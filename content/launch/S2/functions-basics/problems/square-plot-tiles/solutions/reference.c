#include <stdio.h>

/* Tiles on a square plot with side x. x is already long long, so x * x is done in 64 bits. */
long long square(long long x) {
    return x * x;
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
