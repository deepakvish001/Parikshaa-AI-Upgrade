#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power(long long b, long long e, long long p) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Return the number of ordered pairs (i, j), i != j, where key i can copy key j. */
long long count_copies(long long p, const long long* keys, int n) {
    long long primes[40], rest = p - 1;
    int k = 0;
    for (long long q = 2; q * q <= rest; q++) {
        if (rest % q) continue;
        primes[k++] = q;
        while (rest % q == 0) rest /= q;
    }
    if (rest > 1) primes[k++] = rest;
    long long* orders = (long long*)malloc(n * sizeof(long long));
    long long* size = (long long*)malloc(n * sizeof(long long));
    long long* many = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        long long order = p - 1;
        for (int j = 0; j < k; j++)
            while (order % primes[j] == 0 && power(keys[i], order / primes[j], p) == 1) order /= primes[j];
        orders[i] = order;
    }
    qsort(orders, n, sizeof(long long), by_value);
    int d = 0;
    for (int i = 0; i < n; i++) {
        if (d == 0 || size[d - 1] != orders[i]) {
            size[d] = orders[i];
            many[d++] = 0;
        }
        many[d - 1]++;
    }
    long long total = 0;
    for (int i = 0; i < d; i++) {
        long long inside = 0;
        for (int j = 0; j <= i; j++)
            if (size[i] % size[j] == 0) inside += many[j];
        total += many[i] * inside;
    }
    free(orders);
    free(size);
    free(many);
    return total - n;
}

int main(void) {
    long long p;
    int n;
    if (scanf("%lld %d", &p, &n) != 2) return 0;
    long long* keys = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &keys[i]);
    printf("%lld\n", count_copies(p, keys, n));
    free(keys);
    return 0;
}
