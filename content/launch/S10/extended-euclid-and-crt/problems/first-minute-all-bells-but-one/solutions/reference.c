#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, m; /* m == 0 means impossible */
} Rule;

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

static Rule join(Rule a, Rule b) {
    Rule none = {0, 0};
    if (!a.m || !b.m) return none;
    long long g = hcf(a.m, b.m);
    if ((b.x - a.x) % g) return none;
    long long step = b.m / g;
    long long d = (b.x - a.x) / g % step;
    if (d < 0) d += step;
    long long t = (long long)((__int128)d * inverse(a.m / g, step) % step);
    Rule out = {a.x + a.m * t, a.m * step};
    return out;
}

/* bell i rings at x when x % p[i] == r[i]. Returns the first x with at least n - 1 ringing bells, or -1. */
long long first_minute(int n, const long long* p, const long long* r) {
    Rule* after = (Rule*)malloc((n + 1) * sizeof(Rule));
    Rule empty = {0, 1};
    after[n] = empty;
    for (int i = n - 1; i >= 0; i--) {
        Rule bell = {r[i], p[i]};
        after[i] = join(after[i + 1], bell);
    }
    Rule before = empty;
    long long best = -1;
    for (int i = 0; i < n; i++) {
        Rule both = join(before, after[i + 1]);
        if (both.m && (best < 0 || both.x < best)) best = both.x;
        Rule bell = {r[i], p[i]};
        before = join(before, bell);
    }
    free(after);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* p = (long long*)malloc(n * sizeof(long long));
    long long* r = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &p[i], &r[i]);
    printf("%lld\n", first_minute(n, p, r));
    free(p);
    free(r);
    return 0;
}
