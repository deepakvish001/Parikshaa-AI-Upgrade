#include <stdio.h>
#include <stdlib.h>

/* Sort the groups, build prefix counts, and for each start binary search the first end that holds m readings. */
typedef struct { long long v, c; } Group;

static int cmp_group(const void *x, const void *y) {
    long long a = ((const Group *)x)->v, b = ((const Group *)y)->v;
    return (a > b) - (a < b);
}

int main(void) {
    int g;
    long long k;
    if (scanf("%d %lld", &g, &k) != 2) return 0;
    Group *gr = malloc(sizeof(Group) * (size_t)g);
    for (int t = 0; t < g; t++) scanf("%lld %lld", &gr[t].v, &gr[t].c);
    qsort(gr, (size_t)g, sizeof(Group), cmp_group);
    long long *pre = malloc(sizeof(long long) * (size_t)(g + 1));
    pre[0] = 0;
    for (int t = 0; t < g; t++) pre[t + 1] = pre[t] + gr[t].c;
    long long m = pre[g] - k, best = -1;
    for (int i = 0; i < g; i++) {
        /* first j in i..g-1 with pre[j + 1] - pre[i] >= m (closed template) */
        int lo = i, hi = g - 1, j = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (pre[mid + 1] - pre[i] >= m) { j = mid; hi = mid - 1; } else lo = mid + 1;
        }
        if (j == -1) break;
        long long spread = gr[j].v - gr[i].v;
        if (best < 0 || spread < best) best = spread;
    }
    printf("%lld\n", best);
    free(pre);
    free(gr);
    return 0;
}
