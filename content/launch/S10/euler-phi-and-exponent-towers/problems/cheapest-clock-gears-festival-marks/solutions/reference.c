#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long power_mod(long long b, long long e, long long p) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % p;
        b = b * b % p;
        e >>= 1;
    }
    return r;
}

/* Returns the smallest total price of gears that reach every target from 1, or -1. */
long long cheapest_gears(int p, const int* gears, const int* price, int n, const int* targets, int m) {
    long long primes[40], checks[40];
    int count = 0, bits = 0;
    long long rest = p - 1;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d == 0) {
            primes[count++] = d;
            while (rest % d == 0) rest /= d;
        }
    }
    if (rest > 1) primes[count++] = rest;

    long long need = 1;
    for (int j = 0; j < m; j++) {
        if (power_mod(targets[j], need, p) == 1) continue;
        long long order = p - 1;
        for (int i = 0; i < count; i++)
            while (order % primes[i] == 0 && power_mod(targets[j], order / primes[i], p) == 1) order /= primes[i];
        long long a = need, b = order;
        while (b != 0) {
            long long c = a % b;
            a = b;
            b = c;
        }
        need = need / a * order;
    }

    for (int i = 0; i < count; i++) {
        long long q = primes[i];
        if (need % q != 0) continue;
        long long full = 1, step = q;
        while (need % (full * q) == 0) full *= q;
        while ((p - 1) % (step * q) == 0) step *= q;
        checks[bits++] = (p - 1) / (step / full * q);
    }

    const long long INF = 1000000000000000000LL;
    int size = 1 << bits;
    long long cheapest[1024], best[1024];
    for (int i = 0; i < size; i++) cheapest[i] = best[i] = INF;
    for (int i = 0; i < n; i++) {
        int mask = 0;
        for (int bit = 0; bit < bits; bit++)
            if (power_mod(gears[i], checks[bit], p) != 1) mask |= 1 << bit;
        if (price[i] < cheapest[mask]) cheapest[mask] = price[i];
    }

    best[0] = 0;
    for (int mask = 1; mask < size; mask++) {
        if (cheapest[mask] == INF) continue;
        for (int have = 0; have < size; have++)
            if (best[have] + cheapest[mask] < best[have | mask]) best[have | mask] = best[have] + cheapest[mask];
    }
    return best[size - 1] < INF ? best[size - 1] : -1;
}

int main(void) {
    int p, n, m;
    if (scanf("%d %d %d", &p, &n, &m) != 3) return 0;
    int* gears = (int*)malloc(n * sizeof(int));
    int* price = (int*)malloc(n * sizeof(int));
    int* targets = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &gears[i]);
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    for (int i = 0; i < m; i++) scanf("%d", &targets[i]);
    printf("%lld\n", cheapest_gears(p, gears, price, n, targets, m));
    free(gears);
    free(price);
    free(targets);
    return 0;
}
