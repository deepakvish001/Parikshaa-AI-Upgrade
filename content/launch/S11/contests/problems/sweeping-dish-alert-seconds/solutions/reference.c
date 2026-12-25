#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_mod(long long x, long long e, long long p) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * x % p;
        x = x * x % p;
        e >>= 1;
    }
    return r;
}

static int keys[1 << 22], places[1 << 22];

/* return the number of seconds t < T at which the dish is on a watched direction */
long long count_alerts(long long p, long long a, long long b, long long x0, long long T, const int* watched, int k) {
    long long has_start = 0, has_b = 0;
    for (int i = 0; i < k; i++) {
        if (watched[i] == x0) has_start = 1;
        if (watched[i] == b) has_b = 1;
    }
    if (a == 0) return has_start + (T - 1) * has_b;
    if (a == 1) {
        if (b == 0) return T * has_start;
        long long inverse = power_mod(b, p - 2, p), total = 0;
        for (int i = 0; i < k; i++) {
            long long first = (watched[i] - x0 + p) % p * inverse % p;
            if (first < T) total += (T - 1 - first) / p + 1;
        }
        return total;
    }
    long long fixed = b * power_mod((1 - a + p) % p, p - 2, p) % p;
    long long start = (x0 - fixed + p) % p;
    if (start == 0) return T * has_start;
    long long period = p - 1, rest = p - 1;
    for (long long q = 2; rest > 1; q++) {
        if (q * q > rest) q = rest;
        if (rest % q == 0) {
            while (rest % q == 0) rest /= q;
            while (period % q == 0 && power_mod(a, period / q, p) == 1) period /= q;
        }
    }
    long long block = (long long)sqrt((double)period * k) + 1;
    if (block > period) block = period;
    long long power = 1;
    for (int j = 0; j < block; j++) {
        unsigned at = ((unsigned)power * 2654435761u) >> 10;
        while (keys[at] != 0) at = (at + 1) & ((1 << 22) - 1);
        keys[at] = (int)power;
        places[at] = j;
        power = power * a % p;
    }
    long long jump = power_mod(power, p - 2, p), scale = power_mod(start, p - 2, p);
    long long jumps = (period + block - 1) / block, total = 0;
    for (int m = 0; m < k; m++) {
        long long value = (watched[m] - fixed + p) % p * scale % p;
        if (value == 0) continue;
        for (long long i = 0; i < jumps; i++) {
            unsigned at = ((unsigned)value * 2654435761u) >> 10;
            while (keys[at] != 0 && keys[at] != (int)value) at = (at + 1) & ((1 << 22) - 1);
            if (keys[at] != 0) {
                long long first = i * block + places[at];
                if (first < T) total += (T - 1 - first) / period + 1;
                break;
            }
            value = value * jump % p;
        }
    }
    return total;
}

int main(void) {
    long long p, a, b, x0, T;
    int k;
    if (scanf("%lld %lld %lld %lld %lld %d", &p, &a, &b, &x0, &T, &k) != 6) return 0;
    static int watched[1000];
    for (int i = 0; i < k; i++) scanf("%d", &watched[i]);
    printf("%lld\n", count_alerts(p, a, b, x0, T, watched, k));
    return 0;
}
