#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_mod(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (b %= p; e; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

#define MASK ((1u << 23) - 1)
static int key[MASK + 1], where[MASK + 1];

/* a holds the k multipliers of the tape. Returns the first second showing b, or -1. */
long long first_second(long long p, int k, long long b, const long long* a) {
    static long long row[3010];
    long long turn = 1, target = b;
    for (int r = 0; r < k; r++) {
        row[r] = target;
        turn = turn * a[r] % p;
        target = target * power_mod(a[r], p - 2, p) % p;
    }
    long long m = 1;
    while (m * m <= p / k) m++;
    long long back = power_mod(turn, p - 2, p);
    int offset = 0;
    for (long long j = 0; j < m; j++) {
        for (int r = 0; r < k; r++, offset++) {
            int v = (int)row[r];
            unsigned h = ((unsigned)v * 2654435761u) >> 9;
            while (key[h] && key[h] != v) h = (h + 1) & MASK;
            if (!key[h]) {
                key[h] = v;
                where[h] = offset;
            }
            row[r] = row[r] * back % p;
        }
    }
    long long step = power_mod(turn, m, p), big = 1;
    for (long long i = 0; i <= (p - 1) / m + 1; i++) {
        unsigned h = ((unsigned)big * 2654435761u) >> 9;
        while (key[h] && key[h] != (int)big) h = (h + 1) & MASK;
        if (key[h]) return i * m * k + where[h];
        big = big * step % p;
    }
    return -1;
}

int main(void) {
    static long long a[3010];
    long long p, b;
    int k;
    if (scanf("%lld %d %lld", &p, &k, &b) != 3) return 0;
    for (int i = 0; i < k; i++) scanf("%lld", &a[i]);
    printf("%lld\n", first_second(p, k, b, a));
    return 0;
}
