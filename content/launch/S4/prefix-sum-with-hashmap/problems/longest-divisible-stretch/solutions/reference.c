#include <stdio.h>
#include <stdlib.h>

/* The same answer without a hash map: for every prefix index d keep (remainder, d), sort by
   remainder and then by d. In each group of equal remainders the longest stretch is
   (last d) - (first d). O(n log n). */
typedef struct { long long rem; int idx; } Pair;

static int cmp_pair(const void *x, const void *y) {
    const Pair *p = x, *q = y;
    if (p->rem != q->rem) return (p->rem > q->rem) - (p->rem < q->rem);
    return (p->idx > q->idx) - (p->idx < q->idx);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    Pair *p = malloc(sizeof(Pair) * (size_t)(n + 1));
    long long pre = 0;
    p[0].rem = 0;
    p[0].idx = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre += x;
        p[i].rem = ((pre % k) + k) % k;   /* C % can be negative: shift it into 0..k-1 */
        p[i].idx = i;
    }
    qsort(p, (size_t)(n + 1), sizeof(Pair), cmp_pair);
    int best = 0;
    int i = 0;
    while (i <= n) {
        int j = i;
        while (j + 1 <= n && p[j + 1].rem == p[i].rem) j++;
        if (p[j].idx - p[i].idx > best) best = p[j].idx - p[i].idx;
        i = j + 1;
    }
    printf("%d\n", best);
    free(p);
    return 0;
}
