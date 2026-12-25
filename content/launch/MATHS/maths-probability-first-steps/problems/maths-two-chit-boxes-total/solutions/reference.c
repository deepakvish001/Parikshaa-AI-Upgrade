#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

/* Writes p and q: the probability that the two chits add up to s. */
void total_chance(int a, int b, int s, long long* p, long long* q) {
    long long good = 0;
    for (int x = 1; x <= a; x++) {
        if (s - x >= 1 && s - x <= b) good++;
    }
    long long total = (long long)a * b;
    long long g = gcd_of(good, total);
    *p = good / g;
    *q = total / g;
}

int main(void) {
    int a, b, s;
    if (scanf("%d %d %d", &a, &b, &s) != 3) return 0;
    long long p, q;
    total_chance(a, b, s, &p, &q);
    printf("%lld %lld\n", p, q);
    return 0;
}
