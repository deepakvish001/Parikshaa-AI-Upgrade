#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fills order (from the root), par and up (value of the edge to the parent). */
static void root_tree(int n, int root, const int* u, const int* v, const int* w, int* order, int* par, int* up) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* val = (int*)malloc(2 * n * sizeof(int));
    int m = 0;
    for (int i = 0; i <= n; i++) head[i] = -1, par[i] = 0, up[i] = 0;
    for (int i = 0; i < n - 1; i++) {
        int c = w ? w[i] : 1;
        to[m] = v[i]; val[m] = c; nxt[m] = head[u[i]]; head[u[i]] = m++;
        to[m] = u[i]; val[m] = c; nxt[m] = head[v[i]]; head[v[i]] = m++;
    }
    int tail = 1;
    order[0] = root;
    for (int h = 0; h < tail; h++) {
        int x = order[h];
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            int y = to[e];
            if (y != par[x]) {
                par[y] = x;
                up[y] = val[e];
                order[tail++] = y;
            }
        }
    }
    free(head);
    free(nxt);
    free(to);
    free(val);
}

static int depth_[30001], dist_[30001], jump_[15][30001];

static int meet(int x, int y) {
    if (depth_[x] < depth_[y]) {
        int z = x;
        x = y;
        y = z;
    }
    int gap = depth_[x] - depth_[y];
    for (int k = 0; k < 15; k++)
        if (gap >> k & 1) x = jump_[k][x];
    if (x == y) return x;
    for (int k = 14; k >= 0; k--)
        if (jump_[k][x] != jump_[k][y]) x = jump_[k][x], y = jump_[k][y];
    return jump_[0][x];
}

static int metres(int x, int y) { return dist_[x] + dist_[y] - 2 * dist_[meet(x, y)]; }

void shared_trench(int n, const int* u, const int* v, const int* w, int q, const int* s, const int* a, const int* b,
                   int* answer) {
    int* order = (int*)malloc(n * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    root_tree(n, 1, u, v, w, order, jump_[0], up);
    for (int i = 1; i < n; i++) {
        int x = order[i];
        depth_[x] = depth_[jump_[0][x]] + 1;
        dist_[x] = dist_[jump_[0][x]] + up[x];
    }
    for (int k = 1; k < 15; k++)
        for (int x = 0; x <= n; x++) jump_[k][x] = jump_[k - 1][jump_[k - 1][x]];
    for (int i = 0; i < q; i++) {
        int total = metres(s[i], a[i]) + metres(s[i], b[i]);
        answer[i] = (total - metres(a[i], b[i])) / 2;
    }
    free(order);
    free(up);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &s[i], &a[i], &b[i]);
    shared_trench(n, u, v, w, q, s, a, b, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
