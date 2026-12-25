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

static int by_value(const void* x, const void* y) {
    long long u = *(const long long*)x, v = *(const long long*)y;
    return (u > v) - (u < v);
}

/* Fills codes (room for 50000) in increasing order and returns how many there are. */
int secret_codes(long long p, long long k, long long m, long long a, long long b, long long* codes) {
    if (a == 0 || b == 0) {
        if (a == 0 && b == 0) { codes[0] = 0; return 1; }
        return 0;
    }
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
    long long s = 1;
    while (s * s <= n) s++;
    memset(keys, -1, sizeof keys);
    long long value = 1 % p;
    for (long long j = 0; j < s; j++) {
        unsigned h = slot(value);
        if (keys[h] == -1) { keys[h] = value; vals[h] = j; }
        value = value * g % p;
    }
    long long back = power(value, p - 2, p);
    long long y = 0, mod = 1;
    long long powers[2] = {k, m}, stamps[2] = {a, b};
    for (int side = 0; side < 2; side++) {
        long long target = stamps[side], u = 0;
        for (long long i = 0; i <= s; i++) {
            unsigned h = slot(target);
            if (keys[h] != -1) { u = i * s + vals[h]; break; }
            target = target * back % p;
        }
        long long c = powers[side] % n, d = gcd_of(c, n);
        if (u % d) return 0;
        long long nn = n / d;
        long long part = nn > 1 ? u / d * inverse(c / d, nn) % nn : 0;
        long long common = gcd_of(mod, nn);
        if ((part - y) % common) return 0;
        long long step = nn / common;
        long long diff = ((part - y) / common % step + step) % step;
        long long t = step > 1 ? diff * inverse(mod / common, step) % step : 0;
        y += mod * t;
        mod *= step;
    }
    long long x = power(g, y, p), jump = power(g, mod, p);
    int total = (int)(n / mod);
    for (int i = 0; i < total; i++) {
        codes[i] = x;
        x = x * jump % p;
    }
    qsort(codes, total, sizeof(long long), by_value);
    return total;
}

int main(void) {
    long long p, k, m, a, b;
    static long long codes[50005];
    if (scanf("%lld %lld %lld %lld %lld", &p, &k, &m, &a, &b) != 5) return 0;
    int total = secret_codes(p, k, m, a, b, codes);
    printf("%d\n", total);
    for (int i = 0; i < total; i++) printf("%s%lld", i ? " " : "", codes[i]);
    if (total) printf("\n");
    return 0;
}
