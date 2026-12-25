#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

long long count_cogs(long long L, long long k, long long lo, long long hi) {
    static long long primes[50], divs[10000], exact[10000];
    int np = 0, size = 1;
    long long rest = L;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p) continue;
        primes[np++] = p;
        while (rest % p == 0) rest /= p;
    }
    if (rest > 1) primes[np++] = rest;
    divs[0] = 1;
    for (int a = 0; a < np; a++) {
        int before = size;
        for (long long power = primes[a]; L % power == 0; power *= primes[a])
            for (int i = 0; i < before; i++) divs[size++] = divs[i] * power;
    }
    qsort(divs, size, sizeof(long long), by_value);
    for (int i = 0; i < size; i++) exact[i] = hi / divs[i] - (lo - 1) / divs[i];
    for (int a = 0; a < np; a++)
        for (int i = 0; i < size; i++) {
            long long d = divs[i], want = d * primes[a];
            if (L / d % primes[a]) continue;
            long long* found = (long long*)bsearch(&want, divs, size, sizeof(long long), by_value);
            exact[i] -= exact[found - divs];
        }
    long long limit = L / k, total = 0;
    for (int i = 0; i < size; i++)
        if (divs[i] <= limit) total += exact[i];
    return total;
}

int main(void) {
    long long L, k, lo, hi;
    if (scanf("%lld %lld %lld %lld", &L, &k, &lo, &hi) != 4) return 0;
    printf("%lld\n", count_cogs(L, k, lo, hi));
    return 0;
}
