#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we sort the running totals pre[0..n] (pre[0] = 0) together with their
   indices. For each end r, the earliest start is the smallest index j < r with
   pre[j] = pre[r] - k. In the sorted list, all entries with one total are side by side and
   the first of them has the smallest index, so 1 binary search per r finds it. */
typedef struct {
    long long total;
    int idx;
} Entry;

static Entry e[200001];
static long long pre[200001];

static int cmp(const void* x, const void* y) {
    const Entry* p = (const Entry*)x;
    const Entry* q = (const Entry*)y;
    if (p->total != q->total) return p->total < q->total ? -1 : 1;
    return p->idx - q->idx;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    pre[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre[i] = pre[i - 1] + x;
    }
    for (int i = 0; i <= n; i++) {
        e[i].total = pre[i];
        e[i].idx = i;
    }
    qsort(e, n + 1, sizeof(Entry), cmp);
    int best = 0;
    for (int r = 1; r <= n; r++) {
        long long need = pre[r] - k;
        /* first position in e with total >= need */
        int lo = 0, hi = n + 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (e[mid].total < need) lo = mid + 1;
            else hi = mid;
        }
        if (lo <= n && e[lo].total == need && e[lo].idx < r) {
            int length = r - e[lo].idx;
            if (length > best) best = length;
        }
    }
    printf("%d\n", best);
    return 0;
}
