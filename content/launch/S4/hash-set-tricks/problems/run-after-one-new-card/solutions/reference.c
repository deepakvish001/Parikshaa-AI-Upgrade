#include <stdio.h>
#include <stdlib.h>

/* C has no built-in hash set, so this version sorts instead: after sorting, the chains are
   blocks of numbers that grow by 0 (a repeat) or 1. Two neighbouring chains can be joined by
   1 new card exactly when the next one starts 2 above the end of the previous one. */
static int cmp(const void *p, const void *q) {
    long long a = *(const long long *)p, b = *(const long long *)q;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp);
    int best = 0;
    int prevLen = 0;            /* length of the previous chain, 0 before the first */
    long long prevEnd = 0;      /* last number of the previous chain */
    int i = 0;
    while (i < n) {
        long long start = a[i], end = a[i];
        int j = i + 1;
        while (j < n && (a[j] == end || a[j] == end + 1)) {
            end = a[j];
            j++;
        }
        int len = (int)(end - start + 1);
        int cand = len + 1;
        if (prevLen > 0 && start == prevEnd + 2) cand = prevLen + 1 + len;
        if (cand > best) best = cand;
        prevLen = len;
        prevEnd = end;
        i = j;
    }
    printf("%d\n", best);
    free(a);
    return 0;
}
