#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007LL

long long inverse[40];

long long larger(long long room, long long last, long long ways, long long left);

/* The chosen factors end with `last`, taken `run` times, and have `ways` placements;
   `left` slots are empty. Add the placements of all longer lists whose new factors
   are at least `last` and have a product of at most `room`. */
long long extend(long long room, long long last, int run, long long ways, long long left) {
    if (ways == 0 || last > room) return 0;
    long long fresh = ways * left % P, again = fresh * inverse[run + 1] % P;
    long long total = again + fresh * (room - last) % P;
    if (last * last <= room) total += extend(room / last, last, run + 1, again, left - 1);
    return (total + larger(room, last, fresh, left - 1)) % P;
}

/* The next factor c is larger than `last`, it has been placed already (`ways`),
   and at least one more factor follows it. */
long long larger(long long room, long long last, long long ways, long long left) {
    if (ways == 0) return 0;
    long long total = 0, c = last + 1, gap = 0, twins = 0;
    for (; c * c * c <= room; c++) total += extend(room / c, c, 1, ways, left);
    /* exactly one more factor fits: c again, or anything from c + 1 to room / c */
    for (; c * c <= room; c++) gap += room / c - c, twins++;
    return (total + ways * left % P * ((gap + twins * inverse[2]) % P)) % P;
}

/* the number of rows of K strengths with product at most r */
long long rows_up_to(long long K, long long r) {
    return (1 + K * (r - 1) + larger(r, 1, K, K - 1)) % P;
}

/* the largest r with r^t <= n */
long long root_of(long long n, int t) {
    long long low = 1, high = n;
    while (low < high) {
        long long mid = (low + high + 1) / 2, value = 1;
        for (int i = 0; i < t && value <= n; i++) value *= mid;
        if (value <= n) low = mid;
        else high = mid - 1;
    }
    return low;
}

int gcd_of(int a, int b) {
    return b == 0 ? a : gcd_of(b, a % b);
}

/* Return the number of different wheels, modulo P. */
long long count_wheels(long long k, long long n) {
    inverse[1] = 1;
    for (int i = 2; i < 40; i++) inverse[i] = (P - P / i) * inverse[P % i] % P;
    long long total = 0, clear = k; /* clear: the turns that allow only clear glass */
    for (int t = 1; (1LL << t) <= n; t++) {
        if (k % t) continue;
        int phi = 0;
        for (int i = 1; i <= t; i++) phi += gcd_of(i, t) == 1;
        total = (total + phi * rows_up_to(k / t, root_of(n, t))) % P;
        clear -= phi;
    }
    long long inv = 1, b = k % P;
    for (long long e = P - 2; e > 0; e >>= 1) {
        if (e & 1) inv = inv * b % P;
        b = b * b % P;
    }
    return (total + clear) % P * inv % P;
}

int main(void) {
    long long k, n;
    if (scanf("%lld %lld", &k, &n) != 2) return 0;
    printf("%lld\n", count_wheels(k, n));
    return 0;
}
