#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) { long long x = *(const long long*)a, y = *(const long long*)b; return (x > y) - (x < y); }
long long good_steps(long long n, long long limit, long long m) {
    static long long divisors[20000], exact[20000];
    long long primes[64];
    int count = 0, size = 1;
    divisors[0] = 1;
    long long rest = n;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p != 0) continue;
        primes[count++] = p;
        int base = size;
        long long power = 1;
        while (rest % p == 0) {
            rest /= p;
            power *= p;
            for (int i = 0; i < base; i++) divisors[size++] = divisors[i] * power;
        }
    }
    qsort(divisors, size, sizeof(long long), by_value);
    for (int i = 0; i < size; i++) exact[i] = limit / divisors[i];
    for (int k = 0; k < count; k++) {
        long long p = primes[k];
        for (int i = 0; i < size; i++) {
            long long d = divisors[i];
            if (n / d % p == 0) {
                long long want = d * p;
                long long* found = bsearch(&want, divisors, size, sizeof(long long), by_value);
                exact[i] -= exact[found - divisors];
            }
        }
    }
    long long total = 0;
    for (int i = 0; i < size; i++)
        if (n / divisors[i] >= m) total += exact[i];
    return total;
}

int main(void) {
    long long n, limit, m;
    if (scanf("%lld %lld %lld", &n, &limit, &m) != 3) return 0;
    printf("%lld\n", good_steps(n, limit, m));
    return 0;
}
