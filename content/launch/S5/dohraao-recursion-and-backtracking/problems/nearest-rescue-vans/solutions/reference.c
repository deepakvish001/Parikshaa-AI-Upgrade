#include <stdio.h>
#include <stdlib.h>

#define SHIFT (1LL << 17) /* van numbers are below 2^17, so a key keeps the distance and the van apart */

static unsigned long long seed = 7;
static unsigned next_rand(void) {
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (unsigned)(seed >> 33);
}

/* Return the k-th smallest key (k counts from 1) of a[lo..hi]. The keys are all different. */
static long long select_kth(long long *a, int lo, int hi, int k) {
    int r = lo + (int)(next_rand() % (unsigned)(hi - lo + 1));
    long long t = a[r]; a[r] = a[hi]; a[hi] = t;
    long long pivot = a[hi];
    int store = lo;
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) {
            t = a[store]; a[store] = a[j]; a[j] = t;
            store++;
        }
    }
    t = a[store]; a[store] = a[hi]; a[hi] = t;
    int smaller = store - lo;
    if (k <= smaller) return select_kth(a, lo, store - 1, k);
    if (k == smaller + 1) return pivot;
    return select_kth(a, store + 1, hi, k - smaller - 1);
}

void call_vans(const long long *p, int n, long long x, int k, int *van, long long *total) {
    long long *keys = malloc(sizeof(long long) * n);
    long long *work = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) {
        long long d = llabs(p[i] - x);
        keys[i] = work[i] = d * SHIFT + i;
    }
    long long kth = select_kth(work, 0, n - 1, k);
    *van = (int)(kth % SHIFT) + 1;
    /* The k nearest vans are exactly the keys up to kth. */
    *total = 0;
    for (int i = 0; i < n; i++)
        if (keys[i] <= kth) *total += keys[i] / SHIFT;
    free(keys);
    free(work);
}

int main(void) {
    int n, k;
    long long x;
    if (scanf("%d %d %lld", &n, &k, &x) != 3) return 0;
    long long *p = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    int van;
    long long total;
    call_vans(p, n, x, k, &van, &total);
    printf("%d %lld\n", van, total);
    free(p);
    return 0;
}
