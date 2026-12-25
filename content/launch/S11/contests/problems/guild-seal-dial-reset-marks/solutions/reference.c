#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long power(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (; e > 0; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

static int *keys, *vals;
static unsigned mask;
static long long modulus, step_size, back;

unsigned slot(long long y) {
    unsigned h = (unsigned)(((unsigned long long)y * 0x9E3779B1ULL) >> 7) & mask;
    while (keys[h] != 0 && keys[h] != (int)y) h = (h + 1) & mask;
    return h;
}

long long log_of(long long y) {
    for (long long giant = 0;; giant++) {
        unsigned h = slot(y);
        if (keys[h] != 0) return giant * step_size + vals[h];
        y = y * back % modulus;
    }
}

/* Mark i is the pair s[i], t[i]. Returns the number after T nights. */
long long dial_after(long long p, long long a, long long x, long long T, int k, const int* s, const int* t) {
    modulus = p;
    long long order = p - 1, rest = order, primes[64];
    int count = 0;
    for (long long q = 2; q * q <= rest; q++) {
        if (rest % q) continue;
        primes[count++] = q;
        while (rest % q == 0) rest /= q;
    }
    if (rest > 1) primes[count++] = rest;
    long long g = 1;
    for (int bad = 1; bad;) {
        bad = 0;
        for (int i = 0; i < count; i++)
            if (power(g, order / primes[i], p) == 1) bad = 1;
        if (bad) g++;
    }
    step_size = (long long)sqrt((double)order * (2 * k + 2)) + 1;
    if (step_size > order) step_size = order;
    unsigned size = 1;
    while (size < 2 * step_size) size *= 2;
    keys = (int*)calloc(size, sizeof(int));
    vals = (int*)calloc(size, sizeof(int));
    mask = size - 1;
    long long value = 1;
    for (int i = 0; i < step_size; i++) {
        unsigned h = slot(value);
        keys[h] = (int)value;
        vals[h] = i;
        value = value * g % p;
    }
    back = power(value, p - 2, p);
    long long alpha = log_of(a);
    long long u = alpha, w = order;
    while (w) {
        long long r = u % w;
        u = w;
        w = r;
    }
    long long common = u, length = order / common;
    u = alpha / common % length;
    w = length;
    long long s0 = 1, s1 = 0;
    while (w) {
        long long q = u / w, r = u - q * w;
        u = w;
        w = r;
        r = s0 - q * s1;
        s0 = s1;
        s1 = r;
    }
    long long inverse = (s0 % length + length) % length;
    static long long coset[505], pos[505], starts[505], far[505], seen[505];
    static int next_mark[505];
    for (int i = 0; i < k; i++) {
        long long l = log_of(s[i]);
        coset[i] = l % common;
        pos[i] = l / common % length * inverse % length;
    }
    starts[0] = x;
    for (int i = 0; i < k; i++) starts[i + 1] = t[i];
    for (int j = 0; j <= k; j++) {
        long long l = log_of(starts[j]);
        long long c = l % common, at = l / common % length * inverse % length;
        next_mark[j] = -1;
        for (int i = 0; i < k; i++) {
            if (coset[i] != c) continue;
            long long dist = (pos[i] - at + length) % length;
            if (next_mark[j] < 0 || dist < far[j]) {
                next_mark[j] = i;
                far[j] = dist;
            }
        }
        seen[j] = -1;
    }
    int cur = 0;
    while (1) {
        int mark = next_mark[cur];
        long long dist = far[cur];
        if (mark < 0 || T <= dist) break;
        if (seen[cur] >= 0) {
            T %= seen[cur] - T;
            for (int j = 0; j <= k; j++) seen[j] = -1;
            if (T <= dist) break;
        }
        seen[cur] = T;
        T -= dist + 1;
        cur = mark + 1;
    }
    free(keys);
    free(vals);
    return starts[cur] * power(a, T % order, p) % p;
}

int main(void) {
    long long p, a, x, T;
    int k;
    static int s[505], t[505];
    if (scanf("%lld %lld %lld %lld %d", &p, &a, &x, &T, &k) != 5) return 0;
    for (int i = 0; i < k; i++) if (scanf("%d %d", &s[i], &t[i]) != 2) return 0;
    printf("%lld\n", dial_after(p, a, x, T, k, s, t));
    return 0;
}
