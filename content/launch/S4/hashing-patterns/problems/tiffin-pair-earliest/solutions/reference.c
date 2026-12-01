#include <stdio.h>
#include <stdlib.h>

/* C has no built-in hash map, so we build a small one: open addressing with linear probing.
   keys[] holds a weight, pos[] its first 1-based position, and pos 0 means an empty slot. */
#define CAP (1 << 19)

static long long keys[CAP];
static int pos[CAP];
static long long w[200001];

static unsigned slot_of(long long key) {
    unsigned long long h = (unsigned long long)key * 0x9E3779B97F4A7C15ULL;
    return (unsigned)(h >> 45) & (CAP - 1);
}

/* Returns the first position of key, or 0 when it was never stored. */
static int lookup(long long key) {
    unsigned s = slot_of(key);
    while (pos[s] != 0) {
        if (keys[s] == key) return pos[s];
        s = (s + 1) & (CAP - 1);
    }
    return 0;
}

/* Stores key at position p only if it is not there yet, so the first position stays. */
static void store_first(long long key, int p) {
    unsigned s = slot_of(key);
    while (pos[s] != 0) {
        if (keys[s] == key) return;
        s = (s + 1) & (CAP - 1);
    }
    keys[s] = key;
    pos[s] = p;
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    for (int j = 1; j <= n; j++) {
        /* Look before storing w[j], so a tiffin never pairs with itself. */
        int i = lookup(t - w[j]);
        if (i != 0) {
            printf("%d %d\n", i, j);
            return 0;
        }
        store_first(w[j], j);
    }
    printf("-1\n");
    return 0;
}
