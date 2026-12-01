#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we write a tiny one: open addressing with linear probing. It maps a price
   to the number of stalls left of the middle stall j that have it. 4000 prices fit easily in
   8192 slots. */
#define SLOTS 8192
static long long key[SLOTS];
static int cnt[SLOTS];
static char used[SLOTS];

static unsigned slot_of(long long v) {
    unsigned long long h = (unsigned long long)v * 11400714819323198485ull;
    return (unsigned)(h >> 51);   /* the top 13 bits: 0..8191 */
}

static int count_of(long long v) {
    unsigned s = slot_of(v);
    while (used[s]) {
        if (key[s] == v) return cnt[s];
        s = (s + 1) & (SLOTS - 1);
    }
    return 0;
}

static void add_one(long long v) {
    unsigned s = slot_of(v);
    while (used[s] && key[s] != v) s = (s + 1) & (SLOTS - 1);
    used[s] = 1;
    key[s] = v;
    cnt[s]++;
}

int main(void) {
    int n;
    long long T;
    if (scanf("%d %lld", &n, &T) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long ways = 0;
    for (int j = 0; j < n; j++) {
        for (int k = j + 1; k < n; k++) ways += count_of(T - a[j] - a[k]);
        add_one(a[j]);
    }
    printf("%lld\n", ways);
    free(a);
    return 0;
}
