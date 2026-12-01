#include <stdio.h>

long long total_moves(long long n, long long c, long long k) {
    /* The first shelf has c slots. If n tumblers fit, nobody is ever moved. */
    if (n <= c) return 0;
    /* A shelf change happens for every capacity c, c + k, c + 2k, ... that is at most n - 1. */
    long long m = (n - 1 - c) / k + 1;
    /* Moves: c + (c + k) + ... + (c + (m - 1)k). */
    return m * c + k * m * (m - 1) / 2;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, c, k;
        scanf("%lld %lld %lld", &n, &c, &k);
        printf("%lld\n", total_moves(n, c, k));
    }
    return 0;
}
