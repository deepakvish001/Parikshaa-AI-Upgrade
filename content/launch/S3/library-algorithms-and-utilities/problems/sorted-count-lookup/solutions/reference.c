#include <stdio.h>
#include <stdlib.h>

/* C has no lower_bound. 2 hand-written binary searches on the sorted array:
   the first index with a[i] >= x, and the first index with a[i] > x. */
static int bound(const int *a, int n, int x, int strict) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x || (strict && a[mid] == x)) lo = mid + 1;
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
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        int cnt = bound(a, n, x, 1) - bound(a, n, x, 0);
        len += sprintf(out + len, "%d\n", cnt);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
