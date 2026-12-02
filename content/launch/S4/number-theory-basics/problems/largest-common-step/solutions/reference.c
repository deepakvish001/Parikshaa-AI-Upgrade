#include <stdio.h>
#include <stdlib.h>

/* Euclid: gcd(x, y) = gcd(y, x % y), and gcd(x, 0) = x. Both inputs are >= 0 here. */
static long long euclid(long long x, long long y) {
    while (y != 0) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* d works exactly when d divides every a[i] - a[0]: the answer is the gcd of the differences. */
    long long g = 0;
    for (int i = 1; i < n; i++) {
        long long diff = a[i] >= a[0] ? a[i] - a[0] : a[0] - a[i];
        g = euclid(g, diff);
    }
    printf("%lld\n", g > 0 ? g : -1LL);
    free(a);
    return 0;
}
