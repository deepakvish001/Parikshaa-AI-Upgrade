#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, k, d;
    if (scanf("%d %d %d", &n, &k, &d) != 3) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    int *ids = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        ids[i] = a[i];
    }
    /* compress the ids to 0..m-1 with sort + binary search, then use a count array */
    qsort(ids, (size_t)n, sizeof(int), cmp_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || ids[m - 1] != ids[i]) ids[m++] = ids[i];
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ids[mid] < a[i]) lo = mid + 1; else hi = mid;
        }
        a[i] = lo;
    }
    int *cnt = calloc((size_t)m, sizeof(int));
    int distinct = 0;
    long long good = 0;
    for (int i = 0; i < n; i++) {
        if (cnt[a[i]]++ == 0) distinct++;
        if (i >= k && --cnt[a[i - k]] == 0) distinct--;
        if (i >= k - 1 && distinct == d) good++;
    }
    printf("%lld\n", good);
    free(a);
    free(ids);
    free(cnt);
    return 0;
}
