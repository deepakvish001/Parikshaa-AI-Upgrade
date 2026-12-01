#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n), *vals = malloc(sizeof(int) * (size_t)n);
    int *id = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        vals[i] = a[i];
    }
    /* give each different sweet a small id 0..k-1 */
    qsort(vals, (size_t)n, sizeof(int), cmp_int);
    int k = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || vals[i] != vals[i - 1]) vals[k++] = vals[i];
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = k - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (vals[mid] < a[i]) lo = mid + 1; else hi = mid;
        }
        id[i] = lo;
    }
    int *cnt = calloc((size_t)k, sizeof(int));
    int have = 0, bestLen = n + 1, bestL = 0, l = 0;
    for (int r = 0; r < n; r++) {
        if (cnt[id[r]]++ == 0) have++;
        while (have == k) {
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestL = l;
            }
            if (--cnt[id[l]] == 0) have--;
            l++;
        }
    }
    printf("%d %d\n", bestL + 1, bestL + bestLen);
    free(a); free(vals); free(id); free(cnt);
    return 0;
}
