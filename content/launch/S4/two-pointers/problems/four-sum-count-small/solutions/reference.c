#include <stdio.h>
#include <stdlib.h>

/* A small hash map from a pair sum to a count: open addressing with linear probing. */
#define CAP (1u << 20)   /* more than twice the 499500 pairs of 1000 packets */
static long long keys[CAP];
static long long vals[CAP];
static char used[CAP];

static unsigned slot(long long key) {
    unsigned long long h = (unsigned long long)key * 0x9E3779B97F4A7C15ULL;
    return (unsigned)(h >> 44);   /* the top 20 bits */
}

static void add(long long key) {
    unsigned p = slot(key);
    while (used[p] && keys[p] != key) p = (p + 1) & (CAP - 1);
    if (!used[p]) { used[p] = 1; keys[p] = key; vals[p] = 0; }
    vals[p]++;
}

static long long get(long long key) {
    unsigned p = slot(key);
    while (used[p]) {
        if (keys[p] == key) return vals[p];
        p = (p + 1) & (CAP - 1);
    }
    return 0;
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    long long *w = malloc(sizeof(long long) * (size_t)(n + 1));
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    long long total = 0;
    for (int k = 2; k + 1 < n; k++) {
        int j = k - 1;
        for (int i = 0; i < j; i++) add(w[i] + w[j]);
        for (int l = k + 1; l < n; l++) total += get(t - w[k] - w[l]);
    }
    printf("%lld\n", total);
    free(w);
    return 0;
}
