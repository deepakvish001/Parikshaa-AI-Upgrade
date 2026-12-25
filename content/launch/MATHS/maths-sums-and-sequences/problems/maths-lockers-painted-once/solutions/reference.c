#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long gcd_of(long long x, long long y) {
    while (y) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    return x;
}

/* m + 2m + ... up to n */
long long sum_of_multiples(long long m, long long n) {
    long long k = n / m;
    return m * (k * (k + 1) / 2);
}

/* sum of x in [low, high] that exactly one of a and b divides */
long long one_coat_sum(long long low, long long high, long long a, long long b) {
    long long c = a / gcd_of(a, b) * b;
    long long first = sum_of_multiples(a, high) - sum_of_multiples(a, low - 1);
    long long second = sum_of_multiples(b, high) - sum_of_multiples(b, low - 1);
    long long both = sum_of_multiples(c, high) - sum_of_multiples(c, low - 1);
    return first + second - 2 * both;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long low, high, a, b;
        scanf("%lld %lld %lld %lld", &low, &high, &a, &b);
        printf("%lld\n", one_coat_sum(low, high, a, b));
    }
    return 0;
}
