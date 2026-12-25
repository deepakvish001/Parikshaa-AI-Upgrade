#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZE (1 << 17)
static long long keys[SIZE];
static long long vals[SIZE];

static unsigned slot(long long key) {
    unsigned h = (unsigned)((unsigned long long)key * 2654435761ULL) & (SIZE - 1);
    while (keys[h] != -1 && keys[h] != key) h = (h + 1) & (SIZE - 1);
    return h;
}

static long long first_log(long long a, long long b, long long m) {
    long long s = 1;
    while (s * s <= m) s++;
    memset(keys, -1, sizeof keys);
    long long value = b % m;
    for (long long j = 0; j < s; j++) {
        unsigned h = slot(value);
        keys[h] = value;
        vals[h] = j;
        value = value * a % m;
    }
    long long step = 1;
    for (long long j = 0; j < s; j++) step = step * a % m;
    long long cur = 1 % m;
    for (long long i = 1; i <= s; i++) {
        cur = cur * step % m;
        unsigned h = slot(cur);
        if (keys[h] != -1) return i * s - vals[h];
    }
    return -1;
}

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

long long count_nights(long long a, long long b, long long m, long long L, long long R) {
    long long total = 0, x = 1 % m;
    for (long long n = 0; n <= (R < 31 ? R : 31); n++) {
        if (n >= L && x == b) total++;
        x = x * a % m;
    }
    long long lo = L > 32 ? L : 32;
    if (lo > R) return total;
    long long m2 = m, g = gcd_of(m2, a);
    while (g > 1) {
        m2 /= g;
        g = gcd_of(m2, a);
    }
    if (b % (m / m2)) return total;
    long long start = 0, period = 1;
    if (m2 > 1) {
        period = first_log(a % m2, 1, m2);
        long long target = b % m2;
        start = target == 1 ? 0 : first_log(a % m2, target, m2);
    }
    if (start < 0) return total;
    long long first = lo + ((start - lo) % period + period) % period;
    if (first <= R) total += (R - first) / period + 1;
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, m, L, R;
        if (scanf("%lld %lld %lld %lld %lld", &a, &b, &m, &L, &R) != 5) return 0;
        printf("%lld\n", count_nights(a, b, m, L, R));
    }
    return 0;
}
