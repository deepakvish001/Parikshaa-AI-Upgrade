#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long common(long long x, long long y) {
    while (y) {
        long long rest = x % y;
        x = y;
        y = rest;
    }
    return x;
}

/* Writes p and q, the sum of 2 / (k (k + 2)) for a <= k <= b in lowest terms. */
void gulal(long long a, long long b, long long* p_out, long long* q_out) {
    long long front = a * (a + 1);
    long long back = (b + 1) * (b + 2);
    long long p = (2 * a + 1) * back - (2 * b + 3) * front;
    long long q = front * back;
    long long g = common(p, q);
    *p_out = p / g;
    *q_out = q / g;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, p, q;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;
        gulal(a, b, &p, &q);
        printf("%lld %lld\n", p, q);
    }
    return 0;
}
