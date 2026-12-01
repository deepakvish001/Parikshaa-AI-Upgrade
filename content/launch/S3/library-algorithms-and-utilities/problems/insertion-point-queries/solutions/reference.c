#include <stdio.h>
#include <stdlib.h>

/* C's bsearch returns any matching element or NULL, never an insertion point, so we write
   the lower bound: the first index with a[i] >= x, or n if every score is below x. */
static int lower_bound_idx(const int *a, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        int p = lower_bound_idx(a, n, x);
        len += sprintf(out + len, "%d %s\n", p, (p < n && a[p] == x) ? "YES" : "NO");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
