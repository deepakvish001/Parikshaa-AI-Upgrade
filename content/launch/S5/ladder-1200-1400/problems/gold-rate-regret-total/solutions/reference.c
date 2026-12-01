#include <stdio.h>
#include <stdlib.h>

/* Sorts a[lo..hi) and returns the total regret of the pairs inside it. The regret of a pair with one
   day in each half is added while the two sorted halves are merged. */
long long sort_count(long long *a, long long *tmp, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    int mid = lo + (hi - lo) / 2;
    long long tot = sort_count(a, tmp, lo, mid) + sort_count(a, tmp, mid, hi);
    long long ls = 0; /* sum of the left values not yet moved to the output */
    for (int k = lo; k < mid; k++) ls += a[k];
    int i = lo, k = lo;
    for (int j = mid; j < hi; j++) {
        long long r = a[j];
        while (i < mid && a[i] <= r) {
            ls -= a[i];
            tmp[k++] = a[i++];
        }
        tot += ls - (long long)(mid - i) * r;
        tmp[k++] = r;
    }
    while (i < mid) tmp[k++] = a[i++];
    for (int x = lo; x < hi; x++) a[x] = tmp[x];
    return tot;
}

long long total_regret(long long *p, int n) {
    long long *tmp = malloc(sizeof(long long) * (n > 0 ? n : 1));
    long long r = sort_count(p, tmp, 0, n);
    free(tmp);
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *p = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%lld\n", total_regret(p, n));
    free(p);
    return 0;
}
