#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

void split_rooms(int n, int m, int q, const int* u, const int* v, const int* lists, int* out) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(2 * m + 1, sizeof(int));
    int* to = (int*)calloc(2 * m + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = u[i];
        int b = v[i];
        to[2 * i] = b; nxt[2 * i] = head[a]; head[a] = 2 * i;
        to[2 * i + 1] = a; nxt[2 * i + 1] = head[b]; head[b] = 2 * i + 1;
    }
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* pe = (int*)calloc(n + 1, sizeof(int));
    int* it = (int*)calloc(n + 1, sizeof(int));
    int* stk = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int seen = 1;
    int top = 1;
    order[0] = 1; stk[0] = 1; tin[1] = 1; low[1] = 1; pe[1] = -1; par[1] = 1; it[1] = head[1];
    while (top > 0) {
        int x = stk[top - 1];
        int e = it[x];
        if (e >= 0) {
            it[x] = nxt[e];
            int y = to[e];
            if (tin[y] == 0) {
                par[y] = x; pe[y] = e >> 1; it[y] = head[y];
                order[seen] = y; seen++;
                tin[y] = seen; low[y] = seen;
                stk[top] = y; top++;
            } else if ((e >> 1) != pe[x] && tin[y] < low[x]) low[x] = tin[y];
        } else {
            top--;
            if (top > 0 && low[x] < low[par[x]]) low[par[x]] = low[x];
        }
    }
    int V = 2 * n + 1;
    int* blk = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(2 * n + 1, sizeof(int));
    int* bfs = (int*)calloc(2 * n + 1, sizeof(int));
    int* kids = (int*)calloc(n + 1, sizeof(int));
    int* weight = (int*)calloc(2 * n + 1, sizeof(int));
    int* pre = (int*)calloc(2 * n + 1, sizeof(int));
    int* dep = (int*)calloc(2 * n + 1, sizeof(int));
    int* size = (int*)calloc(2 * n + 1, sizeof(int));
    int* heavy = (int*)calloc(2 * n + 1, sizeof(int));
    int* head_of = (int*)calloc(2 * n + 1, sizeof(int));
    int* pos = (int*)calloc(2 * n + 1, sizeof(int));
    int* nxt_pos = (int*)calloc(2 * n + 1, sizeof(int));
    int* at = (int*)calloc(2 * n + 1, sizeof(int));
    int* keys = (int*)calloc(n + 1, sizeof(int));
    int count_nodes = 0;
    bfs[count_nodes] = 1; count_nodes++;
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        int p = par[x];
        blk[x] = low[x] >= tin[p] ? x : blk[p];
        if (blk[x] == x) {
            kids[p]++;
            up[n + x] = p;
            bfs[count_nodes] = n + x; count_nodes++;
        }
        up[x] = n + blk[x];
        bfs[count_nodes] = x; count_nodes++;
    }
    for (int x = 1; x <= n; x++) weight[x] = kids[x] >= (x == 1 ? 2 : 1) ? 1 : 0;
    up[1] = 1;
    pre[1] = weight[1];
    for (int j = 1; j < count_nodes; j++) {
        int x = bfs[j];
        int p = up[x];
        dep[x] = dep[p] + 1;
        pre[x] = pre[p] + (x <= n ? weight[x] : 0);
    }
    for (int j = count_nodes - 1; j > 0; j--) {
        int x = bfs[j];
        int p = up[x];
        size[x]++;
        size[p] += size[x];
        if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
    }
    head_of[1] = 1;
    nxt_pos[1] = 1;
    at[0] = 1;
    for (int j = 1; j < count_nodes; j++) {
        int x = bfs[j];
        int p = up[x];
        head_of[x] = heavy[p] == x ? head_of[p] : x;
        pos[x] = nxt_pos[p];
        nxt_pos[p] += size[x];
        nxt_pos[x] = pos[x] + 1;
        at[pos[x]] = x;
    }
    int from = 0;
    for (int i = 0; i < q; i++) {
        int k = lists[from];
        from++;
        int listed = 0;
        for (int j = 0; j < k; j++) {
            int room = lists[from + j];
            keys[j] = pos[room];
            listed += weight[room];
        }
        from += k;
        qsort(keys, k, sizeof(int), by_value);
        int total = 0;
        int highest = at[keys[0]];
        for (int j = 0; j < k; j++) {
            int x = at[keys[j]];
            int y = at[keys[(j + 1) % k]];
            int both = pre[x] + pre[y];
            while (head_of[x] != head_of[y]) {
                if (dep[head_of[x]] < dep[head_of[y]]) y = up[head_of[y]];
                else x = up[head_of[x]];
            }
            int meet = dep[x] < dep[y] ? x : y;
            total += both - 2 * pre[meet];
            if (dep[meet] < dep[highest]) highest = meet;
        }
        int top_weight = highest <= n ? weight[highest] : 0;
        out[i] = total / 2 + top_weight - listed;
    }

}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    int* lists = (int*)calloc(80001, sizeof(int));
    int* out = (int*)calloc(q + 1, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < 80001; i++)
        if (scanf("%d", &lists[i]) != 1) break;
    split_rooms(n, m, q, u, v, lists, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
