#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the total number of once-only marks over the clocks a = 0 .. m-1. */
long long lead_total(long long m) {
    long long primes[50];
    int powers[50];
    int count = 0;
    long long rest = m;
    for (long long p = 2; p * p <= rest; p += (p == 2 ? 1 : 2)) {
        if (rest % p != 0) continue;
        int e = 0;
        while (rest % p == 0) {
            rest /= p;
            e++;
        }
        primes[count] = p;
        powers[count++] = e;
    }
    if (rest > 1) {
        primes[count] = rest;
        powers[count++] = 1;
    }
    long long total = 0;
    for (int t = 0; t <= 40; t++) {
        long long good = 1;
        for (int j = 0; j < count; j++) {
            long long p = primes[j], power = 1;
            int e = powers[j];
            for (int i = 0; i < e; i++) power *= p;
            long long units = power - power / p;
            if (t == 0) {
                good *= units;
            } else {
                long long step = 1;
                for (int i = 0; i < (e + t - 1) / t; i++) step *= p;
                good *= units + power / step;
            }
        }
        total += m - good;
        if (good == m) break;
    }
    return total;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long m;
        if (scanf("%lld", &m) != 1) return 0;
        printf("%lld\n", lead_total(m));
    }
    return 0;
}
