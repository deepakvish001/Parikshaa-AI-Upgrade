#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* sort_tin;

static int by_tin(const void* x, const void* y) {
    return sort_tin[*(const int*)x] - sort_tin[*(const int*)y];
}

static int lca_of(const int* parent, const int* depth, const int* head, int a, int b) {
    while (head[a] != head[b]) {
        if (depth[head[a]] < depth[head[b]]) b = parent[head[b]];
        else a = parent[head[a]];
    }
    return depth[a] < depth[b] ? a : b;
}
/* parent[i] is p_i for i = 2..n. Shift g has size[g] halls, stored one after another in members.
   Write the total and the number of halls of each shift. */
void meeting_halls(int n, const int* parent, int q, const int* size, const int* members, long long* totals, int* counts) {
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* sz = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* next_free = (int*)calloc(n + 1, sizeof(int));
    int* below = (int*)calloc(n + 1, sizeof(int));
    int* keep = (int*)malloc((2 * n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) {
        sz[i] = 1;
        head[i] = 1;
    }
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        sz[p] += sz[i];
        if (!heavy[p] || sz[i] > sz[heavy[p]]) heavy[p] = i;
    }
    next_free[1] = 1;
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        depth[i] = depth[p] + 1;
        head[i] = heavy[p] == i ? head[p] : i;
        tin[i] = next_free[p];
        next_free[p] += sz[i];
        next_free[i] = tin[i] + 1;
    }
    sort_tin = tin;
    int at = 0;
    for (int g = 0; g < q; g++) {
        int k = size[g], m = k;
        for (int i = 0; i < k; i++) {
            keep[i] = members[at + i];
            below[keep[i]] = 1;
        }
        at += k;
        qsort(keep, k, sizeof(int), by_tin);
        for (int i = 0; i + 1 < k; i++) keep[m++] = lca_of(parent, depth, head, keep[i], keep[i + 1]);
        qsort(keep, m, sizeof(int), by_tin);
        int u = 0;
        for (int i = 0; i < m; i++)
            if (u == 0 || keep[u - 1] != keep[i]) keep[u++] = keep[i];
        long long total = 0;
        int same = 1;
        for (int i = u - 1; i > 0; i--) {
            int v = keep[i];
            int top = lca_of(parent, depth, head, keep[i - 1], v);
            int s = below[v];
            below[top] += s;
            int length = depth[v] - depth[top];
            total += (long long)length * (s < k - s ? s : k - s);
            if (2 * s == k) same += length;
        }
        for (int i = 0; i < u; i++) below[keep[i]] = 0;
        totals[g] = total;
        counts[g] = same;
    }
    free(depth);
    free(head);
    free(tin);
    free(sz);
    free(heavy);
    free(next_free);
    free(below);
    free(keep);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int* size = (int*)malloc(q * sizeof(int));
    int* members = (int*)malloc(200000 * sizeof(int));
    int at = 0;
    for (int g = 0; g < q; g++) {
        scanf("%d", &size[g]);
        for (int i = 0; i < size[g]; i++) scanf("%d", &members[at++]);
    }
    long long* totals = (long long*)malloc(q * sizeof(long long));
    int* counts = (int*)malloc(q * sizeof(int));
    meeting_halls(n, parent, q, size, members, totals, counts);
    for (int g = 0; g < q; g++) printf("%lld %d\n", totals[g], counts[g]);
    free(parent);
    free(size);
    free(members);
    free(totals);
    free(counts);
    return 0;
}
