#include <stdio.h>
#include <stdlib.h>

static long long *tmp; /* one shared buffer for every merge */

/* Sort a[lo..hi] and return the pairs i < j inside it with a[i] - a[j] > k. */
long long sort_count(long long *a, int lo, int hi, long long k) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long total = sort_count(a, lo, mid, k) + sort_count(a, mid + 1, hi, k);
    /* Cross pairs: for a[j], the good left items are a[p..mid], the ones with a[p] > a[j] + k. */
    int p = lo;
    for (int j = mid + 1; j <= hi; j++) {
        while (p <= mid && a[p] <= a[j] + k) p++;
        total += mid - p + 1;
    }
    int i = lo, j = mid + 1, w = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[w++] = a[i++];
        else tmp[w++] = a[j++];
    }
    while (i <= mid) tmp[w++] = a[i++];
    while (j <= hi) tmp[w++] = a[j++];
    for (w = lo; w <= hi; w++) a[w] = tmp[w];
    return total;
}

/* Sorts a in place; the caller does not need the original order. */
long long count_drop_pairs(long long *a, int n, long long k) {
    tmp = malloc(sizeof(long long) * n);
    long long ans = sort_count(a, 0, n - 1, k);
    free(tmp);
    return ans;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", count_drop_pairs(a, n, k));
    free(a);
    return 0;
}
