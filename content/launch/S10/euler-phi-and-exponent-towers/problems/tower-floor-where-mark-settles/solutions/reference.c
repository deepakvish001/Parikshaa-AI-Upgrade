#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long cut(long long v, long long mod) {
    return v < mod ? v : v % mod + mod;
}

/* Returns H and writes the mark. */
int steady_floor(long long a, long long m, long long* mark) {
    long long chain[80], row[80], fresh[80], marks[40];
    chain[0] = m;
    int size = 1;
    while (chain[size - 1] > 1) {
        long long rest = chain[size - 1], phi = rest;
        for (long long p = 2; p * p <= rest; p++) {
            if (rest % p != 0) continue;
            while (rest % p == 0) rest /= p;
            phi -= phi / p;
        }
        if (rest > 1) phi -= phi / rest;
        chain[size++] = phi;
    }
    for (int i = 0; i < size; i++) row[i] = 1;
    for (int floor = 0; floor < 40; floor++) {
        for (int i = 0; i + 1 < size; i++) {
            long long mod = chain[i], e = row[i + 1];
            long long value = cut(1, mod), base = cut(a, mod);
            while (e > 0) {
                if (e & 1) value = cut(value * base, mod);
                e >>= 1;
                if (e > 0) base = cut(base * base, mod);
            }
            fresh[i] = value;
        }
        fresh[size - 1] = 1;
        for (int i = 0; i < size; i++) row[i] = fresh[i];
        marks[floor] = row[0] % m;
    }
    int h = 40;
    while (h > 1 && marks[h - 2] == marks[39]) h--;
    *mark = marks[39];
    return h;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, m, mark;
        if (scanf("%lld %lld", &a, &m) != 2) return 0;
        int h = steady_floor(a, m, &mark);
        printf("%d %lld\n", h, mark);
    }
    return 0;
}
