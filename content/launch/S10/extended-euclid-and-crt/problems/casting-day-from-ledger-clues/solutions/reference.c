#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long hcf(long long a, long long b) {
    while (b) {
        long long x = a % b;
        a = b;
        b = x;
    }
    return a;
}

static long long inverse(long long a, long long m) {
    long long r0 = m, r1 = a % m, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1, x = r0 - q * r1;
        r0 = r1;
        r1 = x;
        x = t0 - q * t1;
        t0 = t1;
        t1 = x;
    }
    return t0 < 0 ? t0 + m : t0;
}

/* clue i: the day leaves remainder r[i] when divided by p[i]. Writes the two answers. */
void casting_day(long long N, int n, const long long* p, const long long* r, long long* first, long long* second) {
    long long rem = 0, mod = 1, day = 0, only = 0;
    for (int k = 1; k <= n; k++) {
        long long q = p[k - 1], s = r[k - 1];
        if (only) {
            if (day % q != s) {
                *first = -1;
                *second = k;
                return;
            }
            continue;
        }
        long long g = hcf(mod, q);
        if ((s - rem) % g) {
            *first = -1;
            *second = k;
            return;
        }
        long long step = q / g;
        long long d = (s - rem) / g % step;
        if (d < 0) d += step;
        long long t = (long long)((__int128)d * inverse(mod / g, step) % step);
        if (step > N / mod) {
            __int128 x = rem + (__int128)mod * t;
            if (x < 1 || x > N) {
                *first = -1;
                *second = k;
                return;
            }
            day = (long long)x;
            only = k;
            continue;
        }
        rem += mod * t;
        mod *= step;
        long long left = rem ? (N - rem) / mod + 1 : N / mod;
        if (left == 1) {
            day = rem ? rem : mod;
            only = k;
        }
    }
    *first = only;
    *second = only ? day : (rem ? (N - rem) / mod + 1 : N / mod);
}

int main(void) {
    long long N;
    int n;
    if (scanf("%lld %d", &N, &n) != 2) return 0;
    long long* p = (long long*)malloc(n * sizeof(long long));
    long long* r = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &p[i], &r[i]);
    long long first, second;
    casting_day(N, n, p, r, &first, &second);
    printf("%lld %lld\n", first, second);
    free(p);
    free(r);
    return 0;
}
