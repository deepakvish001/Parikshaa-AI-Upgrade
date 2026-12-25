#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int sum, pre, suf, best; } Arc;

static int top(int a, int b) { return a > b ? a : b; }

static Arc leaf_of(int v) {
    Arc a = {v, top(v, 0), top(v, 0), top(v, 0)};
    return a;
}

static Arc join_arcs(Arc a, Arc b) {
    Arc c = {a.sum + b.sum, top(a.pre, a.sum + b.pre), top(b.suf, b.sum + a.suf), top(top(a.best, b.best), a.suf + b.pre)};
    return c;
}

/* p[i] is the start bay of nozzle i+1. changes[c] = {i, y}. Write one K per change into out. */
void longest_rides(int m, int n, const int* p, int q, int (*changes)[2], int* out) {
    int size = 1;
    while (size < m) size *= 2;
    int* cnt = (int*)calloc(m, sizeof(int));
    int* start = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        start[i] = p[i];
        cnt[p[i] - 1]++;
    }
    Arc* tree = (Arc*)calloc(2 * size, sizeof(Arc));
    for (int x = 0; x < m; x++) tree[size + x] = leaf_of(cnt[x] - 1);
    for (int node = size - 1; node > 0; node--) tree[node] = join_arcs(tree[2 * node], tree[2 * node + 1]);
    for (int c = 0; c < q; c++) {
        int i = changes[c][0] - 1, y = changes[c][1];
        int where[2] = {start[i] - 1, y - 1};
        for (int side = 0; side < 2; side++) {
            int x = where[side];
            cnt[x] += side == 0 ? -1 : 1;
            tree[size + x] = leaf_of(cnt[x] - 1);
            for (int node = (size + x) / 2; node > 0; node /= 2) tree[node] = join_arcs(tree[2 * node], tree[2 * node + 1]);
        }
        start[i] = y;
        out[c] = top(tree[1].best, tree[1].pre + tree[1].suf);
    }
    free(cnt); free(start); free(tree);
}

int main(void) {
    int m, n, q;
    if (scanf("%d %d %d", &m, &n, &q) != 3) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int (*changes)[2] = malloc(q * sizeof(*changes));
    for (int c = 0; c < q; c++) scanf("%d %d", &changes[c][0], &changes[c][1]);
    int* out = (int*)malloc(q * sizeof(int));
    longest_rides(m, n, p, q, changes, out);
    for (int c = 0; c < q; c++) printf("%d\n", out[c]);
    free(p); free(changes); free(out);
    return 0;
}
