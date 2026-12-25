#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

/* one y with y*y = d (mod p); d is a non-zero square and p is odd */
static long long square_root(long long d, long long p) {
    long long q = p - 1, s = 0;
    while (q % 2 == 0) q /= 2, s++;
    long long z = 2;
    while (power(z, (p - 1) / 2, p) != p - 1) z++;
    long long order = s, c = power(z, q, p), t = power(d, q, p), r = power(d, (q + 1) / 2, p);
    while (t != 1) {
        long long i = 0, u = t;
        while (u != 1) u = u * u % p, i++;
        long long g = power(c, 1LL << (order - i - 1), p);
        order = i;
        c = g * g % p;
        t = t * c % p;
        r = r * g % p;
    }
    return r;
}

/* Returns -1 if every token wins, else the number of winners, written to out in increasing order. */
int free_tokens(long long a, long long b, long long c, long long p, long long* out) {
    int k = 0;
    if (a == 0 && b == 0 && c == 0) return -1;
    if (p == 2) {
        for (long long x = 0; x < 2; x++)
            if ((a * x + b * x + c) % 2 == 0) out[k++] = x;
    } else if (a == 0) {
        if (b != 0) out[k++] = (p - c) * power(b, p - 2, p) % p;
    } else {
        long long d = (b * b % p - 4 * (a * c % p) % p + p) % p;
        long long half = power(2 * a, p - 2, p);
        if (d == 0) {
            out[k++] = (p - b) * half % p;
        } else if (power(d, (p - 1) / 2, p) == 1) {
            long long r = square_root(d, p);
            long long x = (r - b + p) % p * half % p;
            long long y = (2 * p - r - b) % p * half % p;
            out[k++] = x < y ? x : y;
            out[k++] = x < y ? y : x;
        }
    }
    return k;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, c, p, out[2];
        if (scanf("%lld %lld %lld %lld", &a, &b, &c, &p) != 4) return 0;
        int k = free_tokens(a, b, c, p, out);
        printf("%d", k);
        for (int i = 0; i < k; i++) printf(" %lld", out[i]);
        printf("\n");
    }
    return 0;
}
