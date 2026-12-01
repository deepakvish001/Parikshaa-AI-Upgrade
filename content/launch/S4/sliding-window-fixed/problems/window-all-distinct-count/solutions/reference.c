#include <stdio.h>
#include <stdlib.h>

/* C has no map, so the values are compressed: sort a copy, and replace each value by its rank.
   Then a plain count array of size n works, and "distinct" is kept as a counter. */
static int a[100000], b[100000], id[100000], cnt[100000];

static int cmp(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        b[i] = a[i];
    }
    qsort(b, n, sizeof(int), cmp);
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (b[mid] < a[i]) lo = mid + 1; else hi = mid;
        }
        id[i] = lo;
    }
    int distinct = 0, good = 0;
    for (int i = 0; i < n; i++) {
        if (cnt[id[i]]++ == 0) distinct++;
        if (i >= k) {
            if (--cnt[id[i - k]] == 0) distinct--;
        }
        if (i >= k - 1 && distinct == k) good++;
    }
    printf("%d\n", good);
    return 0;
}
