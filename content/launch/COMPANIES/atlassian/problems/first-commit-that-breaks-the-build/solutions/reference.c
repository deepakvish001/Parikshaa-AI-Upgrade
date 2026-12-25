#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Component id of every module, using only the first k links (no recursion). */
static void groups(int n, int k, const int* u, const int* v, int* comp) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((k + 1) * sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* edge = (int*)malloc((n + 1) * sizeof(int));
    int* path = (int*)malloc((n + 1) * sizeof(int));
    int* stk = (int*)malloc((n + 1) * sizeof(int));
    for (int x = 0; x <= n; x++) { head[x] = -1; comp[x] = 0; }
    for (int i = 0; i < k; i++) {
        nxt[i] = head[u[i]];
        head[u[i]] = i;
    }
    int timer = 0, found = 0, depth = 0, size = 0;
    for (int root = 1; root <= n; root++) {
        if (order[root]) continue;
        order[root] = low[root] = ++timer;
        edge[root] = head[root];
        path[depth++] = root;
        stk[size++] = root;
        while (depth > 0) {
            int x = path[depth - 1];
            if (edge[x] >= 0) {
                int y = v[edge[x]];
                edge[x] = nxt[edge[x]];
                if (!order[y]) {
                    order[y] = low[y] = ++timer;
                    edge[y] = head[y];
                    path[depth++] = y;
                    stk[size++] = y;
                } else if (!comp[y] && order[y] < low[x]) {
                    low[x] = order[y];
                }
                continue;
            }
            depth--;
            if (depth > 0 && low[x] < low[path[depth - 1]]) low[path[depth - 1]] = low[x];
            if (low[x] == order[x]) {
                found++;
                int y;
                do {
                    y = stk[--size];
                    comp[y] = found;
                } while (y != x);
            }
        }
    }
    free(head); free(nxt); free(order); free(low); free(edge); free(path); free(stk);
}

/* Commit i (0-based here) adds u[i] -> v[i] of type t[i]. Returns the 1-based commit, or 0. */
int first_break(int n, int m, const int* u, const int* v, const int* t) {
    int* comp = (int*)malloc((n + 1) * sizeof(int));
    int low = 1, high = m + 1;
    while (low < high) {
        int mid = (low + high) / 2;
        groups(n, mid, u, v, comp);
        int bad = 0;
        for (int i = 0; i < mid; i++)
            if (t[i] && comp[u[i]] == comp[v[i]]) bad = 1;
        if (bad) high = mid;
        else low = mid + 1;
    }
    free(comp);
    return low <= m ? low : 0;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* t = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &t[i]);
    printf("%d\n", first_break(n, m, u, v, t));
    return 0;
}
