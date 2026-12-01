#include <stdio.h>
#include <stdlib.h>

/* Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > 2 * a[j]. */
long long count_pairs(long long *a, long long *tmp, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long cnt = count_pairs(a, tmp, lo, mid) + count_pairs(a, tmp, mid + 1, hi);
    /* Pass 1: count the pairs across with a pointer that only moves right. long long keeps 2 * a[j] exact. */
    int i = lo;
    for (int j = mid + 1; j <= hi; j++) {
        while (i <= mid && a[i] <= 2 * a[j]) i++;
        cnt += mid - i + 1;
    }
    /* Pass 2: the ordinary merge. */
    int k = lo, j = mid + 1;
    i = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else tmp[k++] = a[j++];
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return cnt;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n), *tmp = malloc(sizeof(long long) * n);
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    printf("%lld\n", count_pairs(a, tmp, 0, n - 1));
    free(a); free(tmp);
    return 0;
}
