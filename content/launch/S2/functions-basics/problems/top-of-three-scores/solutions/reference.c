#include <stdio.h>

/* The bigger of two numbers. On a tie both are the same, so either is right. */
long long max_of_two(long long x, long long y) {
    if (x > y) return x;
    return y;
}

long long max_of_three(long long a, long long b, long long c) {
    long long best = max_of_two(a, b);
    best = max_of_two(best, c);
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, c;
        scanf("%lld %lld %lld", &a, &b, &c);
        printf("%lld\n", max_of_three(a, b, c));
    }
    return 0;
}
