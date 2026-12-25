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

static long long power(long long x, long long e, long long p) {
    long long r = 1 % p;
    for (x %= p; e; e >>= 1) {
        if (e & 1) r = r * x % p;
        x = x * x % p;
    }
    return r;
}

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

static long long inverse(long long x, long long mod) {
    long long r0 = mod, r1 = x % mod, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1;
        long long r2 = r0 - q * r1, t2 = t0 - q * t1;
        r0 = r1; r1 = r2;
        t0 = t1; t1 = t2;
    }
    return (t0 % mod + mod) % mod;
}

static long long class_d[20], class_r[20], total_n;
static int classes;

static long long union_size(int first, long long mod, long long y, int sign) {
    long long total = 0;
    for (int j = first; j < classes; j++) {
        long long d = class_d[j], r = class_r[j], l = mod, z = y;
        if (mod % d == 0) {
            if (y % d != r) continue;
        } else {
            long long common = gcd_of(mod, d);
            if ((r - y) % common) continue;
            long long part = d / common;
            long long diff = ((r - y) / common % part + part) % part;
            long long t = diff * inverse(mod / common, part) % part;
            l = mod * part;
            z = y + mod * t;
        }
        total += sign * (total_n / l);
        total += union_size(j + 1, l, z, -sign);
    }
    return total;
}

long long beds_visited(long long p, int m, const long long* a, const long long* b) {
    long long n = p - 1, rest = n, primes[40];
    int count = 0;
    for (long long f = 2; f * f <= rest; f++) {
        if (rest % f) continue;
        primes[count++] = f;
        while (rest % f == 0) rest /= f;
    }
    if (rest > 1) primes[count++] = rest;
    long long g = 1;
    while (1) {
        int ok = 1;
        for (int i = 0; i < count; i++) ok = ok && power(g, n / primes[i], p) != 1;
        if (ok) break;
        g++;
    }
    classes = 0;
    total_n = n;
    for (int i = 0; i < m; i++) {
        long long order = n;
        for (int k = 0; k < count; k++)
            while (order % primes[k] == 0 && power(a[i], order / primes[k], p) == 1) order /= primes[k];
        long long d = n / order;
        long long h = power(g, order, p), target = power(b[i], order, p);
        long long s = 1;
        while (s * s <= d) s++;
        memset(keys, -1, sizeof keys);
        long long value = 1 % p;
        for (long long j = 0; j < s; j++) {
            unsigned at = slot(value);
            if (keys[at] == -1) { keys[at] = value; vals[at] = j; }
            value = value * h % p;
        }
        long long back = power(value, p - 2, p), r = 0;
        while (keys[slot(target)] == -1) {
            target = target * back % p;
            r += s;
        }
        class_d[classes] = d;
        class_r[classes] = (r + vals[slot(target)]) % d;
        classes++;
    }
    return union_size(0, 1, 0, 1);
}

int main(void) {
    long long p, a[20], b[20];
    int m;
    if (scanf("%lld %d", &p, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%lld %lld", &a[i], &b[i]) != 2) return 0;
    printf("%lld\n", beds_visited(p, m, a, b));
    return 0;
}
