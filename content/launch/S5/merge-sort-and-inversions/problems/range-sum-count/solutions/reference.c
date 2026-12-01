#include <stdio.h>
#include <stdlib.h>

static long long *tmp; /* one shared buffer for every merge */

/* Sort p[lo..hi] and return the pairs i < j inside it with L <= p[j] - p[i] <= R. */
long long sort_count(long long *p, int lo, int hi, long long L, long long R) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long total = sort_count(p, lo, mid, L, R) + sort_count(p, mid + 1, hi, L, R);
    /* Cross pairs: for p[j], the good p[i] are the left items in [p[j] - R, p[j] - L]. */
    int first = lo, past = lo;
    for (int j = mid + 1; j <= hi; j++) {
        while (first <= mid && p[first] < p[j] - R) first++;
        while (past <= mid && p[past] <= p[j] - L) past++;
        total += past - first;
    }
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (p[i] <= p[j]) tmp[k++] = p[i++];
        else tmp[k++] = p[j++];
    }
    while (i <= mid) tmp[k++] = p[i++];
    while (j <= hi) tmp[k++] = p[j++];
    for (k = lo; k <= hi; k++) p[k] = tmp[k];
    return total;
}

long long count_range_sums(const long long *a, int n, long long L, long long R) {
    long long *p = malloc(sizeof(long long) * (n + 1));
    p[0] = 0;
    for (int r = 0; r < n; r++) p[r + 1] = p[r] + a[r];
    tmp = malloc(sizeof(long long) * (n + 1));
    long long ans = sort_count(p, 0, n, L, R);
    free(p);
    free(tmp);
    return ans;
}

int main(void) {
    int n;
    long long L, R;
    if (scanf("%d %lld %lld", &n, &L, &R) != 3) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", count_range_sums(a, n, L, R));
    free(a);
    return 0;
}
