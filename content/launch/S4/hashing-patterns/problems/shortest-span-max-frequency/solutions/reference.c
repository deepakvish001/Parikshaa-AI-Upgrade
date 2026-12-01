#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we sort (code, position) pairs: equal codes then sit together,
   in order of position, and each run gives the count, the first and the last position. */
typedef struct { long long v; int pos; } Pair;

static int cmp(const void *x, const void *y) {
    const Pair *p = (const Pair *)x, *q = (const Pair *)y;
    if (p->v != q->v) return p->v < q->v ? -1 : 1;
    return p->pos - q->pos;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Pair *a = malloc(sizeof(Pair) * (size_t)n);
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i].v);
        a[i].pos = i;
    }
    qsort(a, (size_t)n, sizeof(Pair), cmp);
    int top = 0, bestLen = n + 1, bestStart = 0;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && a[j].v == a[i].v) j++;
        int count = j - i, firstPos = a[i].pos, lastPos = a[j - 1].pos;
        int length = lastPos - firstPos + 1;
        /* A higher count wins; on the same count the shorter span, then the earlier start. */
        if (count > top || (count == top && (length < bestLen || (length == bestLen && firstPos + 1 < bestStart)))) {
            top = count;
            bestLen = length;
            bestStart = firstPos + 1;
        }
        i = j;
    }
    printf("%d %d\n", bestLen, bestStart);
    free(a);
    return 0;
}
