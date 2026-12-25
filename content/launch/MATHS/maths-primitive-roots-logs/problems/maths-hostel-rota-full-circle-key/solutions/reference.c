#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int primes_of(long long n, long long* found) {
    int k = 0;
    for (long long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
        if (n % d) continue;
        found[k++] = d;
        while (n % d == 0) n /= d;
    }
    if (n > 1) found[k++] = n;
    return k;
}

static long long totient(long long n) {
    long long ps[64];
    int k = primes_of(n, ps);
    long long result = n;
    for (int i = 0; i < k; i++) result -= result / ps[i];
    return result;
}

static long long power(long long b, long long e, long long m) {
    long long r = 1 % m;
    b %= m;
    while (e > 0) {
        if (e & 1) r = r * b % m;
        b = b * b % m;
        e >>= 1;
    }
    return r;
}

static long long common(long long a, long long b) {
    while (b) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

/* Returns -1, or the number of full keys and writes the first full key from x. */
long long rota_key(long long m, long long x, long long* key) {
    long long ps[64], qs[64];
    int k = primes_of(m, ps);
    int cyclic = m == 2 || m == 4 || (k == 1 && ps[0] > 2) || (k == 2 && ps[0] == 2 && m % 4 != 0);
    if (!cyclic) return -1;
    long long n = totient(m);
    int c = primes_of(n, qs);
    long long g = x;
    while (1) {
        int full = common(g, m) == 1;
        for (int i = 0; full && i < c; i++) full = power(g, n / qs[i], m) != 1;
        if (full) break;
        g = g + 1 < m ? g + 1 : 1;
    }
    *key = g;
    return totient(n);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long m, x, key;
        if (scanf("%lld %lld", &m, &x) != 2) return 0;
        long long total = rota_key(m, x, &key);
        if (total < 0) printf("-1\n");
        else printf("%lld %lld\n", total, key);
    }
    return 0;
}
