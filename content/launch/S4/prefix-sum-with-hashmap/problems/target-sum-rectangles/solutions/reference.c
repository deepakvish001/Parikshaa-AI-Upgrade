#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so this one has a small open-addressing table: prefix total -> count.
   It has 16384 slots, more than twice the 5001 prefixes of 1 pair of rows. A slot belongs to the
   current pair of rows only if its stamp equals the pair's number, so clearing is free. */
#define SLOTS 16384
static long long key[SLOTS], cnt[SLOTS];
static int stamp[SLOTS];
static int now = 0;

static unsigned slot_of(long long v) {
    unsigned long long h = (unsigned long long)v * 0x9E3779B97F4A7C15ULL;
    return (unsigned)(h >> 50);   /* top 14 bits: 0..16383 */
}

static long long get(long long v) {
    for (unsigned s = slot_of(v);; s = (s + 1) & (SLOTS - 1)) {
        if (stamp[s] != now) return 0;
        if (key[s] == v) return cnt[s];
    }
}

static void add_one(long long v) {
    for (unsigned s = slot_of(v);; s = (s + 1) & (SLOTS - 1)) {
        if (stamp[s] != now) { stamp[s] = now; key[s] = v; cnt[s] = 1; return; }
        if (key[s] == v) { cnt[s]++; return; }
    }
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    long long *g = malloc(sizeof(long long) * (size_t)n * (size_t)m);
    for (long i = 0; i < (long)n * m; i++) scanf("%lld", &g[i]);
    long long *col = malloc(sizeof(long long) * (size_t)m);   /* col[c] = sum of column c over rows top..bot */
    long long ans = 0;
    for (int top = 0; top < n; top++) {
        for (int c = 0; c < m; c++) col[c] = 0;
        for (int bot = top; bot < n; bot++) {
            now++;            /* a fresh, empty table for this pair of rows */
            add_one(0);       /* the empty prefix */
            long long pre = 0;
            for (int c = 0; c < m; c++) {
                col[c] += g[(long)bot * m + c];
                pre += col[c];
                ans += get(pre - k);
                add_one(pre);
            }
        }
    }
    printf("%lld\n", ans);
    free(g);
    free(col);
    return 0;
}
