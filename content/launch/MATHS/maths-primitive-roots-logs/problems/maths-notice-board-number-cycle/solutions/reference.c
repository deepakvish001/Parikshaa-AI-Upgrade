#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int factors(long long n, long long* primes, int* exps) {
    int found = 0;
    for (long long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
        if (n % d) continue;
        int e = 0;
        while (n % d == 0) n /= d, e++;
        primes[found] = d;
        exps[found++] = e;
    }
    if (n > 1) {
        primes[found] = n;
        exps[found++] = 1;
    }
    return found;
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

/* Writes s and p for the board that starts at 1 % m and is multiplied by a. */
void notice_cycle(long long a, long long m, long long* s_out, long long* p_out) {
    long long primes[64];
    int exps[64];
    long long s = 0, rest = 1, phi = 1;
    int k = factors(m, primes, exps);
    for (int i = 0; i < k; i++) {
        long long q = primes[i];
        int e = exps[i];
        if (a % q == 0) {
            int v = 0;
            for (long long b = a; b % q == 0; b /= q) v++;
            long long need = (e + v - 1) / v;
            if (need > s) s = need;
        } else {
            long long part = 1;
            for (int j = 0; j < e; j++) part *= q;
            rest *= part;
            phi *= part / q * (q - 1);
        }
    }
    long long order = phi;
    k = factors(phi, primes, exps);
    for (int i = 0; i < k; i++) {
        long long r = primes[i];
        while (order % r == 0 && power(a, order / r, rest) == 1 % rest) order /= r;
    }
    *s_out = s;
    *p_out = order;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, m, s, p;
        if (scanf("%lld %lld", &a, &m) != 2) return 0;
        notice_cycle(a, m, &s, &p);
        printf("%lld %lld\n", s, p);
    }
    return 0;
}
