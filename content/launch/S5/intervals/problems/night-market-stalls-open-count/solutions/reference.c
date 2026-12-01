#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

/* How many values in the sorted array arr[0..n-1] are <= x. */
static int count_at_most(const int *arr, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (arr[mid] <= x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

/* A stall [l, r) is open at moment p exactly when l <= p < r.
   open(p) = #(l <= p) - #(r <= p). starts and ends are sorted in place; res gets q answers. */
void stalls_open(int *starts, int *ends, int n, const int *moments, int q, int *res) {
    qsort(starts, n, sizeof(int), cmp_int);
    qsort(ends, n, sizeof(int), cmp_int);
    for (int k = 0; k < q; k++)
        res[k] = count_at_most(starts, n, moments[k]) - count_at_most(ends, n, moments[k]);
}

static int ls[20005], rs[20005], moments[30005], res[30005];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int k = 0; k < n; k++) scanf("%d %d", &ls[k], &rs[k]);
    for (int k = 0; k < q; k++) scanf("%d", &moments[k]);
    stalls_open(ls, rs, n, moments, q, res);
    for (int k = 0; k < q; k++) printf("%d\n", res[k]);
    return 0;
}
