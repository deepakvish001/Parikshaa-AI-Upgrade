#include <stdio.h>
#include <stdlib.h>

/* C has qsort but no unique: sort, keep a value only when it differs from the last kept one,
   then answer each query with a hand-written lower_bound. */
static int cmp_int(const void *p, const void *q) {
    int a = *(const int *)p, b = *(const int *)q;
    return (a > b) - (a < b);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    qsort(a, n, sizeof(int), cmp_int);
    int d = 0;
    for (int i = 0; i < n; i++)
        if (d == 0 || a[d - 1] != a[i]) a[d++] = a[i];
    char *out = malloc((size_t)(d + q + 2) * 12);
    size_t len = sprintf(out, "%d\n", d);
    for (int i = 0; i < d; i++) len += sprintf(out + len, i ? " %d" : "%d", a[i]);
    out[len++] = '\n';
    for (int j = 0; j < q; j++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        int lo = 0, hi = d; /* first index with a[i] >= x */
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        if (lo < d && a[lo] == x) len += sprintf(out + len, "%d\n", lo + 1);
        else len += sprintf(out + len, "ABSENT\n");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
