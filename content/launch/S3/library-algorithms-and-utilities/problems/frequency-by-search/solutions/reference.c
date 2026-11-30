#include <stdio.h>
#include <stdlib.h>

/* qsort once, then count x as (first index > x) - (first index >= x). */
static int *a;
static int n;

static int cmp_int(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

static int bound(int v, int strict) { /* strict = 0: first a[i] >= v; strict = 1: first a[i] > v */
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < v || (strict && a[mid] == v)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    int q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    qsort(a, n, sizeof(int), cmp_int);
    char *out = malloc((size_t)q * 16 + 16);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int x, y;
        if (scanf("%d %d", &x, &y) != 2) return 0;
        int cx = bound(x, 1) - bound(x, 0), cy = bound(y, 1) - bound(y, 0);
        len += sprintf(out + len, "%d %s\n", cx + cy, cx > cy ? "YES" : "NO");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
