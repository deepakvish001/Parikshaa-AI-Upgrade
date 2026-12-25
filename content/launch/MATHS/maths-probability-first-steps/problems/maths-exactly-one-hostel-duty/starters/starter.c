#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

static long long upto(long long m, long long a, long long b, long long both_step) {
    return m / a + m / b - 2 * (m / both_step);
}

/* Writes p and q: the probability of exactly one duty. */
void one_duty(long long L, long long R, long long a, long long b, long long* p, long long* q) {
    /* TODO: your code here */
    *p = 0;
    *q = 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
