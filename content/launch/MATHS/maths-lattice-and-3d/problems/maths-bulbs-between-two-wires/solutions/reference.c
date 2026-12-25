#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long floor_div(long long x, long long y) {
    return x / y - (x % y < 0);
}

long long floor_sum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (n > 0) {
        total += floor_div(a, m) * (n * (n - 1) / 2) + floor_div(b, m) * n;
        a -= floor_div(a, m) * m;
        b -= floor_div(b, m) * m;
        long long high = a * n + b;
        if (high < m) break;
        n = high / m;
        b = high % m;
        long long t = m;
        m = a;
        a = t;
    }
    return total;
}

long long block(long long start, long long end, long long ua, long long ub, long long uc,
                long long la, long long lb, long long lc) {
    long long size = end - start;
    if (size <= 0) return 0;
    return floor_sum(size, uc, ua, ua * start + ub) + floor_sum(size, lc, -la, -(la * start + lb)) + size;
}

/* Return the number of lit bulbs in columns 0..n. */
long long count_bulbs(long long n, long long a, long long b, long long c, long long d, long long e, long long f) {
    long long p = a * f - d * c;
    long long s = b * f - e * c;
    if (p > 0) {
        long long cut = -floor_div(s, p);
        if (cut < 0) cut = 0;
        if (cut > n + 1) cut = n + 1;
        return block(0, cut, d, e, f, a, b, c) + block(cut, n + 1, a, b, c, d, e, f);
    }
    if (p < 0) {
        long long cut = floor_div(s, -p) + 1;
        if (cut < 0) cut = 0;
        if (cut > n + 1) cut = n + 1;
        return block(0, cut, a, b, c, d, e, f) + block(cut, n + 1, d, e, f, a, b, c);
    }
    if (s >= 0) return block(0, n + 1, a, b, c, d, e, f);
    return block(0, n + 1, d, e, f, a, b, c);
}

int main(void) {
    int T;
    if (scanf("%d", &T) != 1) return 0;
    while (T--) {
        long long n, a, b, c, d, e, f;
        scanf("%lld %lld %lld %lld %lld %lld %lld", &n, &a, &b, &c, &d, &e, &f);
        printf("%lld\n", count_bulbs(n, a, b, c, d, e, f));
    }
    return 0;
}
