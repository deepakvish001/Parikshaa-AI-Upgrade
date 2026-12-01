#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so here is a small one: open addressing over 2^18 slots (more than
   2 * n), keys are the entry values, used[] marks a filled slot. */
#define SIZE (1u << 18)
static long long keys[SIZE];
static int counts[SIZE];
static char used[SIZE];

static unsigned slot_of(long long v) {
    unsigned long long x = (unsigned long long)v;
    x ^= x >> 33;
    x *= 0xff51afd7ed558ccdULL;
    x ^= x >> 33;
    return (unsigned)(x & (SIZE - 1));
}

static unsigned find_slot(long long v) {
    unsigned s = slot_of(v);
    while (used[s] && keys[s] != v) s = (s + 1) & (SIZE - 1);
    return s;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        unsigned s = find_slot(k - x);
        if (used[s]) pairs += counts[s];
        s = find_slot(x);
        used[s] = 1;
        keys[s] = x;
        counts[s]++;
    }
    printf("%lld\n", pairs);
    return 0;
}
