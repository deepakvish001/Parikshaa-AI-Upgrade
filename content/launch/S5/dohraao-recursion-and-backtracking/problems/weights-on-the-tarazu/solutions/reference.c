#include <stdio.h>
#include <stdlib.h>

static long long *buf;
static int len;

/* s is (right pan) - (dal pan) for the weights before i in this half. */
static void collect_sums(const long long *w, int i, int end, long long s) {
    if (i == end) {
        buf[len++] = s;
        return;
    }
    collect_sums(w, i + 1, end, s + w[i]); /* weight i on the right pan */
    collect_sums(w, i + 1, end, s - w[i]); /* weight i on the dal pan */
    collect_sums(w, i + 1, end, s);        /* weight i stays in the box */
}

static int cmp_ll(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

static long long *sums_of(const long long *w, int from, int to, int *count, int sorted) {
    int size = 1;
    for (int i = from; i < to; i++) size *= 3;
    buf = malloc(sizeof(long long) * size);
    len = 0;
    collect_sums(w, from, to, 0);
    if (sorted) qsort(buf, size, sizeof(long long), cmp_ll);
    *count = size;
    return buf;
}

/* first position in a[0..n-1] (sorted) with a value >= v */
static int lower_bound(const long long *a, int n, long long v) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int m = (lo + hi) / 2;
        if (a[m] < v) lo = m + 1; else hi = m;
    }
    return lo;
}

long long count_ways(const long long *w, int n, long long x) {
    int mid = n / 2, nl, nr;
    long long *left = sums_of(w, 0, mid, &nl, 1);
    long long *right = sums_of(w, mid, n, &nr, 1); /* both sorted: the searches then walk the right list in order */
    long long total = 0;
    for (int k = 0; k < nl; k++) {
        long long need = x - left[k];
        total += lower_bound(right, nr, need + 1) - lower_bound(right, nr, need);
    }
    free(left);
    free(right);
    return total;
}

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long w[24];
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", count_ways(w, n, x));
    return 0;
}
