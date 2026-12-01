#include <stdio.h>
#include <stdlib.h>

/* Sorts idx[lo..hi] by score (a[idx[k]]), and adds to cnt[s] the smaller scores to the right of
   student s that are inside this part. The values never move; only the indexes do. */
void count_smaller(const int *a, int *idx, int *tmp, int *cnt, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    count_smaller(a, idx, tmp, cnt, lo, mid);
    count_smaller(a, idx, tmp, cnt, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        /* A left student going out adds the right students already out: all strictly smaller. */
        if (a[idx[i]] <= a[idx[j]]) { cnt[idx[i]] += j - (mid + 1); tmp[k++] = idx[i++]; }
        else tmp[k++] = idx[j++];
    }
    while (i <= mid) { cnt[idx[i]] += j - (mid + 1); tmp[k++] = idx[i++]; }
    while (j <= hi) tmp[k++] = idx[j++];
    for (k = lo; k <= hi; k++) idx[k] = tmp[k];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n), *idx = malloc(sizeof(int) * n);
    int *tmp = malloc(sizeof(int) * n), *cnt = calloc(n, sizeof(int));
    for (int k = 0; k < n; k++) { scanf("%d", &a[k]); idx[k] = k; }
    count_smaller(a, idx, tmp, cnt, 0, n - 1);
    for (int k = 0; k < n; k++) printf(k > 0 ? " %d" : "%d", cnt[k]);
    printf("\n");
    free(a); free(idx); free(tmp); free(cnt);
    return 0;
}
