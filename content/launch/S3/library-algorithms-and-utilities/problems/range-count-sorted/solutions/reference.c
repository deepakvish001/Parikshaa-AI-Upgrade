#include <stdio.h>
#include <stdlib.h>

/* Sort once with qsort, then 2 binary searches per query: the first amount >= l and the first
   amount > r. The comparator returns (a > b) - (a < b): never a - b, which can overflow int. */
static int asc(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

static int first_at_least(const int *a, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

static int first_above(const int *a, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *vals = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &vals[i]) != 1) return 0;
    qsort(vals, (size_t)n, sizeof(int), asc);
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int l, r;
        if (scanf("%d %d", &l, &r) != 2) return 0;
        len += sprintf(out + len, "%d\n", first_above(vals, n, r) - first_at_least(vals, n, l));
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(vals);
    return 0;
}
