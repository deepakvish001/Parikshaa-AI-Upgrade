#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no sorted set. The prices never change, so sort them once and binary search for the
   first price > b; the price just before it is the answer. */
static int asc(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    qsort(a, n, sizeof(int), asc);
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int b;
        if (scanf("%d", &b) != 1) return 0;
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= b) lo = mid + 1;
            else hi = mid;
        }
        if (lo == 0) len += sprintf(out + len, "NONE\n");
        else len += sprintf(out + len, "%d\n", a[lo - 1]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
