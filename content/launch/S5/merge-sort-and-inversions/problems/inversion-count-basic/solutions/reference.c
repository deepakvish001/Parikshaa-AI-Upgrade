#include <stdio.h>
#include <stdlib.h>

/* Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j]. */
long long count_inversions(int *a, int *tmp, int lo, int hi) {
    /* Base case: one coach has no pair. */
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    /* Leap of faith: the pairs inside each half are counted, and each half comes back sorted. */
    long long inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        /* A tie goes left. A smaller right number makes mid - i + 1 pairs with the waiting left numbers. */
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else { inv += mid - i + 1; tmp[k++] = a[j++]; }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return inv;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n), *tmp = malloc(sizeof(int) * n);
    for (int k = 0; k < n; k++) scanf("%d", &a[k]);
    printf("%lld\n", count_inversions(a, tmp, 0, n - 1));
    free(a); free(tmp);
    return 0;
}
