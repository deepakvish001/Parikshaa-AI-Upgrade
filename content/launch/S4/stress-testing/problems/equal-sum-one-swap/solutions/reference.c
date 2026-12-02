#include <stdio.h>
#include <stdlib.h>

/* Sort B with its positions; for each a[i] in order, binary search for a[i] - d and take the
   smallest position among the equal balances, so the output matches the other references. */
typedef struct { long long v; int pos; } Item;

static int cmp(const void *x, const void *y) {
    const Item *p = x, *q = y;
    if (p->v != q->v) return p->v < q->v ? -1 : 1;
    return p->pos - q->pos;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    Item *b = malloc(sizeof(Item) * (size_t)m);
    long long sa = 0, sb = 0;
    for (int i = 0; i < n; i++) { scanf("%lld", &a[i]); sa += a[i]; }
    for (int j = 0; j < m; j++) { scanf("%lld", &b[j].v); b[j].pos = j + 1; sb += b[j].v; }
    long long diff = sa - sb;
    if (diff % 2 != 0) { printf("-1\n"); return 0; }
    long long d = diff / 2;
    qsort(b, (size_t)m, sizeof(Item), cmp);
    for (int i = 0; i < n; i++) {
        long long need = a[i] - d;
        int lo = 0, hi = m;   /* the first item with v >= need */
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (b[mid].v < need) lo = mid + 1; else hi = mid;
        }
        if (lo < m && b[lo].v == need) {
            printf("%d %d\n", i + 1, b[lo].pos);
            return 0;
        }
    }
    printf("-1\n");
    free(a);
    free(b);
    return 0;
}
