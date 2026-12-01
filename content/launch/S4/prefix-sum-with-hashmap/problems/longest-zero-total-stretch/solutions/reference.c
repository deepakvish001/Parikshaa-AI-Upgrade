#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we sort instead. Each running total pre[i] (i = 0..n, pre[0] = 0 is
   the empty start) is stored with its index. After sorting by (total, index), equal totals sit
   side by side; for one total, the longest zero stretch runs from its smallest index to its
   largest index. */
typedef struct {
    long long total;
    int idx;
} Entry;

static Entry e[200001];

static int cmp(const void* x, const void* y) {
    const Entry* p = (const Entry*)x;
    const Entry* q = (const Entry*)y;
    if (p->total != q->total) return p->total < q->total ? -1 : 1;
    return p->idx - q->idx;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long pre = 0;
    e[0].total = 0;
    e[0].idx = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre += x;
        e[i].total = pre;
        e[i].idx = i;
    }
    qsort(e, n + 1, sizeof(Entry), cmp);
    int best = 0;
    int start = 0; /* first position of the current group of equal totals */
    for (int j = 1; j <= n + 1; j++) {
        if (j == n + 1 || e[j].total != e[start].total) {
            /* group start .. j - 1: smallest index first, largest index last */
            int length = e[j - 1].idx - e[start].idx;
            if (length > best) best = length;
            start = j;
        }
    }
    printf("%d\n", best);
    return 0;
}
