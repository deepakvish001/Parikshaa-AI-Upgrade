#include <stdio.h>
#include <stdlib.h>
#include <math.h>

typedef unsigned long long u64;

u64 mulmod(u64 a, u64 b, u64 m) {
    return (unsigned __int128)a * b % m;
}

u64 powmod(u64 a, u64 e, u64 m) {
    u64 r = 1 % m;
    a %= m;
    while (e) {
        if (e & 1) r = mulmod(r, a, m);
        a = mulmod(a, a, m);
        e >>= 1;
    }
    return r;
}

int isPrime(u64 n) {
    static const u64 bases[12] = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};
    if (n < 2) return 0;
    for (int i = 0; i < 12; i++)
        if (n % bases[i] == 0) return n == bases[i];
    u64 d = n - 1;
    int s = 0;
    while (!(d & 1)) d >>= 1, s++;
    for (int i = 0; i < 12; i++) {
        u64 x = powmod(bases[i], d, n);
        if (x == 1 || x == n - 1) continue;
        int good = 0;
        for (int j = 1; j < s && !good; j++) {
            x = mulmod(x, x, n);
            good = x == n - 1;
        }
        if (!good) return 0;
    }
    return 1;
}

int fits(u64 r, int k, u64 n) {
    u64 p = 1;
    for (int i = 0; i < k; i++) {
        if (r != 0 && p > n / r) return 0;
        p *= r;
    }
    return 1;
}

u64 power(u64 r, int k) {
    u64 p = 1;
    for (int i = 0; i < k; i++) p *= r;
    return p;
}

/* Returns p and writes k, with p prime and p^k == n; returns -1 and writes -1 if there is none. */
long long mosaic_level(long long n, int* levels) {
    for (int k = 59; k >= 1; k--) {
        u64 r = n;
        if (k > 1) {
            r = llround(pow((double)n, 1.0 / k));
            while (r > 0 && !fits(r, k, n)) r--;
            while (fits(r + 1, k, n)) r++;
        }
        if (power(r, k) == (u64)n) {
            if (isPrime(r)) {
                *levels = k;
                return r;
            }
            break;
        }
    }
    *levels = -1;
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        int k;
        scanf("%lld", &n);
        long long p = mosaic_level(n, &k);
        printf("%lld %d\n", p, k);
    }
    return 0;
}
