#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long hcf(long long a, long long b) {
    while (b) {
        long long x = a % b;
        a = b;
        b = x;
    }
    return a;
}

static long long inverse(long long a, long long m) {
    long long r0 = m, r1 = a % m, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1, x = r0 - q * r1;
        r0 = r1;
        r1 = x;
        x = t0 - q * t1;
        t0 = t1;
        t1 = x;
    }
    return t0 < 0 ? t0 + m : t0;
}

static void walk(int start, int size, int k, long long x, __int128 period, long long L, long long R,
                 const long long* p, const long long* r, __int128* sums) {
    if (period > R) {
        if (x >= L && x <= R) sums[size] += 1;
    } else {
        long long P = (long long)period;
        long long upto = x <= R ? (R - x) / P + 1 : 0;
        long long below = x < L ? (L - 1 - x) / P + 1 : 0;
        sums[size] += upto - below;
    }
    for (int i = start; i < k; i++) {
        if (period > R) {
            if (x % p[i] == r[i]) walk(i + 1, size + 1, k, x, period, L, R, p, r, sums);
            continue;
        }
        long long P = (long long)period;
        long long g = hcf(P, p[i]);
        if ((r[i] - x) % g) continue;
        long long step = p[i] / g;
        long long d = (r[i] - x) / g % step;
        if (d < 0) d += step;
        long long t = (long long)((__int128)d * inverse(P / g, step) % step);
        __int128 next = x + period * t;
        if (next <= R) walk(i + 1, size + 1, k, (long long)next, period * step, L, R, p, r, sums);
    }
}

/* bell i rings at x when x % p[i] == r[i]. Counts the x in [L, R] with exactly t ringing bells. */
long long exact_minutes(int t, long long L, long long R, int k, const long long* p, const long long* r) {
    __int128 sums[16] = {0};
    walk(0, 0, k, 0, 1, L, R, p, r, sums);
    __int128 total = 0, ways = 1;
    for (int j = t; j <= k; j++) {
        total += ((j - t) % 2 ? -ways : ways) * sums[j];
        ways = ways * (j + 1) / (j + 1 - t);
    }
    return (long long)total;
}

int main(void) {
    int T;
    if (scanf("%d", &T) != 1) return 0;
    while (T--) {
        int k, t;
        long long L, R, p[15], r[15];
        if (scanf("%d %d %lld %lld", &k, &t, &L, &R) != 4) return 0;
        for (int i = 0; i < k; i++) scanf("%lld %lld", &p[i], &r[i]);
        printf("%lld\n", exact_minutes(t, L, R, k, p, r));
    }
    return 0;
}
