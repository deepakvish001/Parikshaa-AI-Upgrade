#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}
static int place(const long long* all, int len, long long v) {
    int lo = 0, hi = len - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (all[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Returns the number of hooks of a wheel of size m that get at least one cloth. */
long long used_hooks(long long m, int n, const long long* steps) {
    static long long primes[64], all[20000];
    static char marked[20000];
    int np = 0, len = 1;
    long long rest = m;
    for (long long d = 2; d * d <= rest; d++) {
        if (rest % d) continue;
        primes[np++] = d;
        while (rest % d == 0) rest /= d;
    }
    if (rest > 1) primes[np++] = rest;
    all[0] = 1;
    for (int k = 0; k < np; k++) {
        long long p = primes[k];
        int old = len;
        for (int i = 0; i < len; i++) {
            if (i < old && all[i] % p == 0) continue;
            if (m % (all[i] * p) == 0) all[len++] = all[i] * p;
        }
    }
    qsort(all, len, sizeof all[0], by_value);
    for (int i = 0; i < n; i++) {
        long long a = steps[i], b = m;
        while (b) {
            long long t = a % b;
            a = b;
            b = t;
        }
        marked[place(all, len, a)] = 1;
    }
    long long total = 0;
    for (int i = 0; i < len; i++) {
        long long g = all[i];
        for (int k = 0; k < np; k++)
            if (g % primes[k] == 0 && marked[place(all, len, g / primes[k])]) marked[i] = 1;
        if (!marked[i]) continue;
        long long size = m / g;
        for (int k = 0; k < np; k++)
            if (size % primes[k] == 0) size -= size / primes[k];
        total += size;
    }
    return total;
}

int main(void) {
    static long long steps[50000];
    long long m;
    int n;
    if (scanf("%lld %d", &m, &n) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &steps[i]);
    printf("%lld\n", used_hooks(m, n, steps));
    return 0;
}
