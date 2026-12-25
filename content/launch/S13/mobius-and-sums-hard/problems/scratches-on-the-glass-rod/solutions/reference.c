#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL

#define INV3 332748118LL
#define INV6 166374059LL

/* 1 + 4 + 9 + ... + m * m */
long long squares(long long m) {
    return m * (m + 1) / 2 % P * ((2 * m + 1) % P) % P * INV3 % P;
}

/* the sum of b * d over b, d <= m with b + d > m */
long long pieces(long long m) {
    long long side = m * (m + 1) / 2 % P;
    long long low = (m - 1) * m / 2 % P * ((m + 1) * (m + 2) / 2 % P) % P * INV6 % P;
    return (side * side + P - low) % P;
}

/* Return the sum of the fineness of all pieces, modulo P. */
long long sum_of_fineness(long long n) {
    long long size = 1;
    while (size < n && (double)size * size * size < (double)n * n) size += 1 + size / 64;
    if (size > n) size = n;
    int* mu = (int*)malloc(sizeof(int) * (size + 1));
    char* composite = (char*)calloc(size + 1, 1);
    long long* small = (long long*)calloc(size + 1, sizeof(long long));
    for (long long i = 0; i <= size; i++) mu[i] = 1;
    for (long long v = 2; v <= size; v++) {
        if (composite[v]) continue;
        for (long long j = v; j <= size; j += v) {
            composite[j] = 1;
            mu[j] = -mu[j];
        }
        for (long long j = v * v; j <= size; j += v * v) mu[j] = 0;
    }
    for (long long g = 1; g <= size; g++) small[g] = (small[g - 1] + mu[g] * (g * g % P) + P) % P;
    long long far = n / size;
    long long* big = (long long*)calloc(far + 1, sizeof(long long)); /* sums up to n / j */
    for (long long j = far; j >= 1; j--) {
        long long x = n / j, s = 1;
        while ((s + 1) * (s + 1) <= x) s++;
        long long value = (1 + squares(s) * small[s]) % P;
        for (long long b = 1; b <= s; b++) {
            if (mu[b]) value -= mu[b] * (b * b % P * squares(x / b) % P);
        }
        value %= P;
        for (long long i = 2; i <= s; i++) {
            long long rest = j * i <= far ? big[j * i] : small[x / i];
            value -= i * i % P * rest % P;
        }
        big[j] = (value % P + P) % P;
    }
    long long total = 0, before = 0;
    for (long long left = 1; left <= n;) {
        long long m = n / left, right = n / m;
        long long upto = right <= size ? small[right] : big[m];
        total = (total + (upto - before + P) % P * pieces(m)) % P;
        before = upto;
        left = right + 1;
    }
    free(mu);
    free(composite);
    free(small);
    free(big);
    return total;
}

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    printf("%lld\n", sum_of_fineness(n));
    return 0;
}
