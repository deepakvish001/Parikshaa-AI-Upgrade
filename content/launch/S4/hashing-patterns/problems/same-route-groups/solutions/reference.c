#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so we group by sorting: every commuter's set becomes a sorted list of
   distinct stops, the commuters are sorted by those lists, and equal sets end up side by side. */
static int *stopv;      /* all distinct sorted stops, commuter after commuter */
static int *start, *len;

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

static int cmp_set(const void *a, const void *b) {
    int p = *(const int *)a, q = *(const int *)b;
    int m = len[p] < len[q] ? len[p] : len[q];
    for (int i = 0; i < m; i++) {
        int x = stopv[start[p] + i], y = stopv[start[q] + i];
        if (x != y) return (x > y) - (x < y);
    }
    return (len[p] > len[q]) - (len[p] < len[q]);
}

static int same_set(int p, int q) {
    if (len[p] != len[q]) return 0;
    for (int i = 0; i < len[p]; i++)
        if (stopv[start[p] + i] != stopv[start[q] + i]) return 0;
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    stopv = malloc(sizeof(int) * 100005);
    start = malloc(sizeof(int) * (size_t)n);
    len = malloc(sizeof(int) * (size_t)n);
    int *order = malloc(sizeof(int) * (size_t)n);
    int used = 0;
    for (int t = 0; t < n; t++) {
        int k;
        scanf("%d", &k);
        start[t] = used;
        for (int i = 0; i < k; i++) scanf("%d", &stopv[used + i]);
        qsort(stopv + used, (size_t)k, sizeof(int), cmp_int);
        int m = 0;   /* keep each stop once */
        for (int i = 0; i < k; i++)
            if (i == 0 || stopv[used + i] != stopv[used + i - 1]) stopv[used + m++] = stopv[used + i];
        len[t] = m;
        used += m;
        order[t] = t;
    }
    qsort(order, (size_t)n, sizeof(int), cmp_set);
    int groups = 0, best = 0, run = 0;
    for (int i = 0; i < n; i++) {
        if (i > 0 && same_set(order[i], order[i - 1])) {
            run++;
        } else {
            groups++;
            run = 1;
        }
        if (run > best) best = run;
    }
    printf("%d %d\n", groups, best);
    free(stopv);
    free(start);
    free(len);
    free(order);
    return 0;
}
