#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_steps(long long n, long long K, long long m) {
    long long primes[16];
    int np = 0;
    long long x = n;
    for (long long d = 2; d * d <= x; d += (d == 2 ? 1 : 2)) {
        if (x % d == 0) {
            primes[np++] = d;
            while (x % d == 0) x /= d;
        }
    }
    if (x > 1) primes[np++] = x;
    static long long divisors[10000];
    int nd = 1;
    divisors[0] = 1;
    for (int j = 0; j < np; j++) {
        int before = nd;
        for (long long power = primes[j]; n % power == 0; power *= primes[j])
            for (int i = 0; i < before; i++) divisors[nd++] = divisors[i] * power;
    }
    long long total = 0;
    static long long terms[1 << 12];
    for (int at = 0; at < nd; at++) {
        long long g = divisors[at];
        if (g > n / m) continue;
        long long rest = n / g;
        int size = 1;
        terms[0] = 1;
        for (int j = 0; j < np; j++) {
            if (rest % primes[j] != 0) continue;
            for (int i = 0; i < size; i++) terms[size + i] = -terms[i] * primes[j];
            size *= 2;
        }
        long long upto = K / g;
        for (int i = 0; i < size; i++) total += upto / terms[i];
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, K, m;
        if (scanf("%lld %lld %lld", &n, &K, &m) != 3) return 0;
        printf("%lld\n", count_steps(n, K, m));
    }
    return 0;
}
