#include <stdio.h>
#include <stdlib.h>

/* Sort, prefix sums (long long), then the largest k with pre[k] <= b by binary search. */
static long long p[100005], pre[100005];

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &p[i]) != 1) return 0;
    qsort(p, n, sizeof p[0], cmp);
    for (int k = 1; k <= n; k++) pre[k] = pre[k - 1] + p[k - 1];
    char *out = malloc((size_t)q * 8 + 1);
    size_t pos = 0;
    for (int j = 0; j < q; j++) {
        long long b;
        if (scanf("%lld", &b) != 1) return 0;
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (pre[mid] <= b) lo = mid; else hi = mid - 1;
        }
        pos += sprintf(out + pos, "%d\n", lo);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
