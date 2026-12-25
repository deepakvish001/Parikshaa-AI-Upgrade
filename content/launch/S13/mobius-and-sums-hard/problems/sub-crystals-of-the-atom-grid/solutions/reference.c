#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007LL

/* Return the number of sub-crystals that are not enlarged, thinness at most n, modulo P. */
long long count_sub_crystals(long long n) {
    const long long INV3 = 333333336;
    long long size = 40;
    while ((double)size * size * size * 8 < (double)n * n) size += 1 + size / 64;
    if (size > n) size = n;
    long long* sigma = (long long*)calloc(size + 1, sizeof(long long)); /* then prefix sums */
    for (long long i = 1; i <= size; i++)
        for (long long j = i; j <= size; j += i) sigma[j] += i;
    for (long long i = 1; i <= size; i++) sigma[i] = (sigma[i] + sigma[i - 1]) % P;
    long long far = n / size;
    long long* big = (long long*)calloc(far + 1, sizeof(long long)); /* sums up to n / j */
    for (long long j = 1; j <= far; j++) {
        long long x = n / j, s = 0, value = 0;
        while ((s + 1) * (s + 1) <= x) {
            s++;
            long long q = x / s;
            value += (q * (q + 1) / 2 + s * q) % P;
        }
        value %= P;
        big[j] = (value + P - s * (s + 1) / 2 % P * s % P) % P;
    }
    int cube = 1;
    while ((long long)(cube + 1) * (cube + 1) * (cube + 1) <= n) cube++;
    int* mu = (int*)calloc(cube + 1, sizeof(int));
    mu[1] = 1;
    for (int i = 1; i <= cube; i++)
        for (int j = 2 * i; j <= cube; j += i) mu[j] -= mu[i];
    long long total = 0;
    for (long long k = 1; k <= cube; k++) {
        if (mu[k] == 0) continue;
        long long k3 = k * k * k, m = n / k3, before = 0;
        for (long long left = 1; left <= m;) {
            long long v = m / left, right = m / v;
            long long upto = right * (right + 1) / 2 % P * (2 * right + 1) % P * INV3 % P;
            long long inner = v <= size ? sigma[v] : big[k3 * left];
            total = (total + mu[k] * ((upto - before + P) % P * inner % P) + P) % P;
            before = upto;
            left = right + 1;
        }
    }
    free(sigma);
    free(big);
    free(mu);
    return total;
}

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    printf("%lld\n", count_sub_crystals(n));
    return 0;
}
