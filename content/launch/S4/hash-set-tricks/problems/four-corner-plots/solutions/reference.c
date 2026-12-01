#include <stdio.h>
#include <stdlib.h>

/* The pegs as keys x * B + y, sorted, so a corner is found by binary search. */
#define B 1000000001LL

static long long *keys;
static int nkeys;

static int cmp_ll(const void *p, const void *q) {
    long long u = *(const long long *)p, v = *(const long long *)q;
    return (u > v) - (u < v);
}

static int has_key(long long key) {
    int lo = 0, hi = nkeys - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (keys[mid] == key) return 1;
        if (keys[mid] < key) lo = mid + 1;
        else hi = mid - 1;
    }
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *xs = malloc(sizeof(long long) * (size_t)n);
    long long *ys = malloc(sizeof(long long) * (size_t)n);
    keys = malloc(sizeof(long long) * (size_t)n);
    for (int p = 0; p < n; p++) {
        scanf("%lld %lld", &xs[p], &ys[p]);
        keys[p] = xs[p] * B + ys[p];
    }
    nkeys = n;
    qsort(keys, (size_t)n, sizeof(long long), cmp_ll);
    long long ans = 0;
    for (int p = 0; p < n; p++) {
        for (int q = 0; q < n; q++) {
            if (xs[q] > xs[p] && ys[q] > ys[p] && has_key(xs[p] * B + ys[q]) && has_key(xs[q] * B + ys[p]))
                ans++;
        }
    }
    printf("%lld\n", ans);
    free(xs); free(ys); free(keys);
    return 0;
}
