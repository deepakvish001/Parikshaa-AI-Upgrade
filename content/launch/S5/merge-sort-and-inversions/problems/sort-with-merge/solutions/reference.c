#include <stdio.h>
#include <stdlib.h>

/* Sorts a[lo..hi] (both ends included) and returns the number of jumps inside it. */
long long sort_count(long long *a, long long *tmp, int lo, int hi) {
    /* Base case: one number is already sorted, and it has no jumps. */
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    /* Leap of faith: both halves come back sorted, with their own jumps counted. */
    long long jumps = sort_count(a, tmp, lo, mid) + sort_count(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        /* A tie goes to the left half; a right number that goes first is one jump. */
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else { tmp[k++] = a[j++]; jumps++; }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    for (k = lo; k <= hi; k++) a[k] = tmp[k];
    return jumps;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n), *tmp = malloc(sizeof(long long) * n);
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    long long jumps = sort_count(a, tmp, 0, n - 1);
    for (int k = 0; k < n; k++) printf(k > 0 ? " %lld" : "%lld", a[k]);
    printf("\n%lld\n", jumps);
    free(a); free(tmp);
    return 0;
}
