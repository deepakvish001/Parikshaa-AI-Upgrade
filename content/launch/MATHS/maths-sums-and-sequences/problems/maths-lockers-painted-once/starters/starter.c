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
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
