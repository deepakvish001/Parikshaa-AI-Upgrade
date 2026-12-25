#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* sum of floor((a * i + b) / m) over 0 <= i < n */
static long long floor_sum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (n) {
        total += (n - 1) * n / 2 * (a / m);
        a %= m;
        total += n * (b / m);
        b %= m;
        long long last = a * n + b;
        if (last < m) break;
        n = last / m;
        b = last % m;
        long long swap = m;
        m = a;
        a = swap;
    }
    return total;
}

/* Return how many i in 1..n have (a * i) % m < (b * i) % m. */
long long count_behind(long long n, long long m, long long a, long long b) {
    long long gap = (a - b + m) % m;
    long long behind = floor_sum(n + 1, m, a, 0) - floor_sum(n + 1, m, b, 0) - floor_sum(n + 1, m, gap, 0);
    if (a < b) behind += n * (n + 1) / 2;
    return behind;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, m, a, b;
        if (scanf("%lld %lld %lld %lld", &n, &m, &a, &b) != 4) return 0;
        printf("%lld\n", count_behind(n, m, a, b));
    }
    return 0;
}
