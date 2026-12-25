#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007LL

static long long power_of(long long b, long long e) {
    long long r = 1;
    for (b %= P; e; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return r;
}

static long long inverse[2010], power[2010], value[2010], after[2010], prefix[2010];

static long long upto(long long n, int d) {
    if (n <= d) return value[n];
    after[d] = 1;
    for (int i = d; i > 0; i--) after[i - 1] = after[i] * (n - i) % P;
    long long before = 1, total = 0;
    for (int i = 0; i <= d; i++) {
        long long term = value[i] * before % P * after[i] % P * inverse[i] % P * inverse[d - i] % P;
        total = (total + ((d - i) & 1 ? P - term : term)) % P;
        before = before * (n - i) % P;
    }
    return total;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* c holds the k highest allowed notes (you may reorder it). Returns the sum modulo 1000000007. */
long long loudest_total(int k, long long* c) {
    qsort(c, k, sizeof(long long), by_value);
    prefix[0] = 1;
    for (int i = 0; i < k; i++) prefix[i + 1] = prefix[i] * c[i] % P;
    int size = k + 2;
    long long factorial = 1;
    for (int i = 2; i < size; i++) factorial = factorial * i % P;
    inverse[size - 1] = power_of(factorial, P - 2);
    for (int i = size - 1; i > 0; i--) inverse[i - 1] = inverse[i] * i % P;
    for (int i = 0; i < size; i++) power[i] = 1;
    long long rest = 0;
    for (int e = 1; e <= k; e++) {
        for (int i = 0; i < size; i++) power[i] = power[i] * i % P;
        long long running = 0;
        for (int i = 0; i <= e + 1; i++) {
            running = (running + power[i]) % P;
            value[i] = running;
        }
        int j = k - e;
        long long low = j ? c[j - 1] - 1 : 0, high = c[j] - 1;
        if (high <= low) continue;
        long long top = upto(high, e + 1);
        long long bottom = upto(low, e + 1);
        rest = (rest + prefix[j] * ((top - bottom + P) % P)) % P;
    }
    return (c[k - 1] * prefix[k] - rest + P) % P;
}

int main(void) {
    static long long c[2010];
    int k;
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) scanf("%lld", &c[i]);
    printf("%lld\n", loudest_total(k, c));
    return 0;
}
