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
    long long both_step = a / gcd_of(a, b) * b;
    long long good = upto(R, a, b, both_step) - upto(L - 1, a, b, both_step);
    long long total = R - L + 1;
    long long g = gcd_of(good, total);
    *p = good / g;
    *q = total / g;
}

int main(void) {
    long long L, R, a, b;
    if (scanf("%lld %lld %lld %lld", &L, &R, &a, &b) != 4) return 0;
    long long p, q;
    one_duty(L, R, a, b, &p, &q);
    printf("%lld %lld\n", p, q);
    return 0;
}
