#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int below(const int* tree, int i) {
    int total = 0;
    for (; i > 0; i &= i - 1) total += tree[i];
    return total;
}
/* parent[v] for v = 2..n; ropeway i joins a[i] and b[i]; query j is x[j], y[j]. Writes one count per query. */
void district_ropeways(int n, const int* parent, int m, const int* a, const int* b, int q, const int* x, const int* y, int* answer) {
    int* child = (int*)calloc(n + 1, sizeof(int));
    int* sibling = (int*)calloc(n + 1, sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* sz = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* st = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 2; v <= n; v++) {
        sibling[v] = child[parent[v]];
        child[parent[v]] = v;
    }
    int depth = 0, seen = 0;
    st[depth++] = 1;
    while (depth > 0) {
        int u = st[--depth];
        order[seen++] = u;
        tin[u] = seen;
        for (int c = child[u]; c; c = sibling[c]) st[depth++] = c;
    }
    for (int v = 1; v <= n; v++) sz[v] = 1;
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    int* point_head = (int*)malloc((n + 1) * sizeof(int));
    int* point_next = (int*)malloc(2 * m * sizeof(int));
    int* point_at = (int*)malloc(2 * m * sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(4 * q * sizeof(int));
    int (*event)[4] = (int (*)[4])malloc(4 * q * sizeof(int[4]));
    for (int i = 0; i <= n; i++) point_head[i] = head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int from = i < m ? tin[a[i]] : tin[b[i - m]];
        point_at[i] = i < m ? tin[b[i]] : tin[a[i - m]];
        point_next[i] = point_head[from];
        point_head[from] = i;
    }
    int events = 0;
    for (int j = 0; j < q; j++) {
        int xl = tin[x[j]], xr = tin[x[j]] + sz[x[j]] - 1;
        int yl = tin[y[j]], yr = tin[y[j]] + sz[y[j]] - 1;
        int first[2][2] = {{xl, xr}, {1, 0}};
        int lo = yl, hi = yr;
        if (xl <= yl && yr <= xr) {
            first[0][0] = xl; first[0][1] = yl - 1;
            first[1][0] = yr + 1; first[1][1] = xr;
        } else if (yl <= xl && xr <= yr) {
            first[0][0] = yl; first[0][1] = xl - 1;
            first[1][0] = xr + 1; first[1][1] = yr;
            lo = xl;
            hi = xr;
        }
        for (int k = 0; k < 2; k++) {
            if (first[k][0] > first[k][1]) continue;
            for (int side = 0; side < 2; side++) {
                int row = side ? first[k][0] - 1 : first[k][1];
                event[events][0] = j;
                event[events][1] = side ? -1 : 1;
                event[events][2] = lo;
                event[events][3] = hi;
                nxt[events] = head[row];
                head[row] = events++;
            }
        }
    }
    int* tree = (int*)calloc(n + 1, sizeof(int));
    for (int j = 0; j < q; j++) answer[j] = 0;
    for (int row = 0; row <= n; row++) {
        for (int p = point_head[row]; p >= 0; p = point_next[p])
            for (int i = point_at[p]; i <= n; i += i & -i) tree[i]++;
        for (int e = head[row]; e >= 0; e = nxt[e])
            answer[event[e][0]] += event[e][1] * (below(tree, event[e][3]) - below(tree, event[e][2] - 1));
    }
    free(child); free(sibling); free(tin); free(sz); free(order); free(st); free(point_head);
    free(point_next); free(point_at); free(head); free(nxt); free(event); free(tree);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) scanf("%d", &parent[v]);
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &x[j], &y[j]);
    district_ropeways(n, parent, m, a, b, q, x, y, answer);
    for (int j = 0; j < q; j++) printf("%d\n", answer[j]);
    free(parent); free(a); free(b); free(x); free(y); free(answer);
    return 0;
}
