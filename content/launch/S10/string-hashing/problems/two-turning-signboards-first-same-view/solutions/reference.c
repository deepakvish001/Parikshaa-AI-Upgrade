#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
#define MOD ((1ULL << 61) - 1)
#define BASE 131542391ULL

static u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}

static u64* windows(const char* s, int n, int w) {
    u64* h = calloc(n + w + 1, sizeof(u64));
    u64* out = malloc(n * sizeof(u64));
    u64 top = 1;
    for (int i = 0; i < n + w; i++) h[i + 1] = (mulm(h[i], BASE) + s[i % n]) % MOD;
    for (int i = 0; i < w; i++) top = mulm(top, BASE);
    for (int i = 0; i < n; i++) out[i] = (h[i + w] + MOD - mulm(h[i], top)) % MOD;
    free(h);
    return out;
}

static long long inverse_of(long long a, long long mod) {
    long long r0 = mod, r1 = a % mod, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1, r = r0 - q * r1, t = t0 - q * t1;
        r0 = r1;
        r1 = r;
        t0 = t1;
        t1 = t;
    }
    return (t0 % mod + mod) % mod;
}

typedef struct {
    u64 hash;
    long long rest, key;
} Start;

static int by_start(const void* a, const void* b) {
    const Start *x = a, *y = b;
    if (x->hash != y->hash) return x->hash < y->hash ? -1 : 1;
    if (x->rest != y->rest) return x->rest < y->rest ? -1 : 1;
    return (x->key > y->key) - (x->key < y->key);
}

static int lower(const Start* s, int n, Start v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (by_start(&s[mid], &v) < 0) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
long long first_match(const char* a, const char* b, int w) {
    int n = strlen(a), m = strlen(b), g = n, y = m;
    while (y) {
        int r = g % y;
        g = y;
        y = r;
    }
    long long step = m / g, inverse = inverse_of(n / g, step);
    u64 *ha = windows(a, n, w), *hb = windows(b, m, w);
    Start* keys = malloc(m * sizeof(Start));
    for (int j = 0; j < m; j++) keys[j] = (Start){hb[j], j % g, j / g * inverse % step};
    qsort(keys, m, sizeof(Start), by_start);
    long long best = -1;
    for (int i = 0; i < n; i++) {
        long long u = i / g * inverse % step;
        Start want = {ha[i], i % g, u};
        int at = lower(keys, m, want);
        if (at == m || keys[at].hash != want.hash || keys[at].rest != want.rest) {
            want.key = 0;
            at = lower(keys, m, want);
            if (at == m || keys[at].hash != want.hash || keys[at].rest != want.rest) continue;
        }
        long long t = i + (long long)n * ((keys[at].key - u + step) % step);
        if (best < 0 || t < best) best = t;
    }
    return best;
}

int main(void) {
    int n, m, w;
    static char a[200005], b[200005];
    if (scanf("%d %d %d %200000s %200000s", &n, &m, &w, a, b) != 5) return 0;
    printf("%lld\n", first_match(a, b, w));
    return 0;
}
