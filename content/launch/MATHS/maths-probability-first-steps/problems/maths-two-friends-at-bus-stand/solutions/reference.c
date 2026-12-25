#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long bad_twice(long long h, long long w) {
    long long tall = h > 0 ? h : 0;
    long long out = h - w > 0 ? h - w : 0;
    return tall * tall - out * out;
}
/* Writes the chance that they meet, in lowest terms, to *p and *q. */
void meet_chance(long long P, long long Q, long long a, long long b, long long* p, long long* q) {
    long long total = 2 * P * Q;
    long long good = total - bad_twice(Q - a, P) - bad_twice(P - b, Q);
    long long x = good, y = total;
    while (y) {
        long long r = x % y;
        x = y;
        y = r;
    }
    *p = good / x;
    *q = total / x;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long P, Q, a, b, p, q;
        if (scanf("%lld %lld %lld %lld", &P, &Q, &a, &b) != 4) return 0;
        meet_chance(P, Q, a, b, &p, &q);
        printf("%lld %lld\n", p, q);
    }
    return 0;
}
