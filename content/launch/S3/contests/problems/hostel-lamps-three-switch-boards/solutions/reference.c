#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common_divisor(long long x, long long y) {
    while (y != 0) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}

long long lamps_on(long long n, long long a, long long b, long long c) {
    long long ab = a / common_divisor(a, b) * b;
    long long ac = a / common_divisor(a, c) * c;
    long long abc = ab / common_divisor(ab, c) * c;
    long long after_two = n / a - n / ab;
    long long third = n / c;
    long long both = n / ac - n / abc;
    return after_two + third - 2 * both;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n, a, b, c;
        if (scanf("%lld %lld %lld %lld", &n, &a, &b, &c) != 4) return 0;
        printf("%lld\n", lamps_on(n, a, b, c));
    }
    return 0;
}
