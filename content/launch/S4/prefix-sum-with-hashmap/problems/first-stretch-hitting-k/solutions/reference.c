#include <stdio.h>
#include <stdlib.h>

/* An open-addressing hash map from a 64-bit prefix value to the LAST day index where it was seen. */
#define CAP (1 << 19)
static long long keys[CAP];
static int vals[CAP];
static char used[CAP];

static unsigned slot_of(long long v) {
    unsigned long long h = (unsigned long long)v * 0x9E3779B97F4A7C15ULL;
    return (unsigned)(h >> 45);
}

static int lookup(long long v) {   /* -1 if absent */
    unsigned s = slot_of(v);
    while (used[s]) {
        if (keys[s] == v) return vals[s];
        s = (s + 1) & (CAP - 1);
    }
    return -1;
}

static void put(long long v, int d) {
    unsigned s = slot_of(v);
    while (used[s] && keys[s] != v) s = (s + 1) & (CAP - 1);
    used[s] = 1;
    keys[s] = v;
    vals[s] = d;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    put(0, 0);
    long long pre = 0;
    for (int r = 1; r <= n; r++) {
        long long x;
        scanf("%lld", &x);
        pre += x;
        int d = lookup(pre - k);
        if (d >= 0) {
            printf("%d %d\n", d + 1, r);
            return 0;
        }
        put(pre, r);   /* store AFTER the lookup, so a stretch is never empty */
    }
    printf("-1\n");
    return 0;
}
