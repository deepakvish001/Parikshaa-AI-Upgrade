#include <stdio.h>
#include <stdlib.h>

/* Sort the indices by value, then 2 pointers from both ends: lo < hi in sorted order
   means 2 different positions. Print the 2 original indices, smaller first. */
static long long a[80005];
static int idx[80005];

static int cmp(const void *p, const void *q) {
    long long u = a[*(const int *)p], w = a[*(const int *)q];
    return (u > w) - (u < w);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long x;
        if (scanf("%d %lld", &n, &x) != 2) return 0;
        for (int k = 0; k < n; k++) {
            if (scanf("%lld", &a[k]) != 1) return 0;
            idx[k] = k;
        }
        qsort(idx, n, sizeof(int), cmp);
        int lo = 0, hi = n - 1, fi = -1, fj = -1;
        while (lo < hi) {
            long long s = a[idx[lo]] + a[idx[hi]];
            if (s == x) {
                fi = idx[lo] + 1;
                fj = idx[hi] + 1;
                break;
            }
            if (s < x) lo++;
            else hi--;
        }
        if (fi < 0) printf("-1\n");
        else if (fi < fj) printf("%d %d\n", fi, fj);
        else printf("%d %d\n", fj, fi);
    }
    return 0;
}
