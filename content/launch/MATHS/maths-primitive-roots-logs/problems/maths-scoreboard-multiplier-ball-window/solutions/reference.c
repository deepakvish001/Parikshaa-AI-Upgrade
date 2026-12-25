#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 17)
static long long keys[SLOTS], vals[SLOTS];

static int slot(long long key) {
    int h = (int)((unsigned long long)key * 11400714819323198485ULL >> 47);
    while (keys[h] != -1 && keys[h] != key) h = (h + 1) & (SLOTS - 1);
    return h;
}

/* smallest k >= 1 with a^k = b (mod m), or -1 */
static long long first_exponent(long long a, long long b, long long m) {
    long long n = 1;
    while (n * n <= m) n++;
    memset(keys, -1, sizeof keys);
    long long x = b, step = 1;
    for (long long j = 0; j < n; j++) {
        int h = slot(x);
        keys[h] = x;
        vals[h] = j;
        x = x * a % m;
        step = step * a % m;
    }
    x = 1;
    for (long long i = 1; i <= n; i++) {
        x = x * step % m;
        int h = slot(x);
        if (keys[h] == x) return i * n - vals[h];
    }
    return -1;
}

/* Returns the count of balls in low..high showing b and writes the first such ball. */
long long ball_window(long long a, long long b, long long m, long long low, long long high, long long* first) {
    *first = -1;
    long long k = b == 1 ? 0 : first_exponent(a, b, m);
    if (k < 0) return 0;
    long long period = first_exponent(a, 1, m);
    if (k < low) k += (low - k + period - 1) / period * period;
    if (k > high) return 0;
    *first = k;
    return (high - k) / period + 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, m, low, high, first;
        if (scanf("%lld %lld %lld %lld %lld", &a, &b, &m, &low, &high) != 5) return 0;
        long long total = ball_window(a, b, m, low, high, &first);
        printf("%lld %lld\n", total, first);
    }
    return 0;
}
