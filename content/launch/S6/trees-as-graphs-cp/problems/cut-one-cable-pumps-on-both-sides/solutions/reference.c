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

/* Returns the cable number (or -1) and writes the difference. */
int best_cut(int n, const int* load, const int* pump, const int* u, const int* v, int* diff) {
    int* order = (int*)malloc(n * sizeof(int));
    int* par = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* rooms = (int*)calloc(n + 1, sizeof(int));
    root_tree(n, 1, u, v, NULL, order, par, up);
    for (int i = 1; i <= n; i++) heavy[i] = load[i - 1], rooms[i] = pump[i - 1];
    for (int i = n - 1; i > 0; i--) {
        heavy[par[order[i]]] += heavy[order[i]];
        rooms[par[order[i]]] += rooms[order[i]];
    }
    int best = -1;
    *diff = -1;
    for (int i = 0; i < n - 1; i++) {
        int low = par[v[i]] == u[i] ? v[i] : u[i];
        if (rooms[low] > 0 && rooms[low] < rooms[1]) {
            int d = abs(heavy[1] - 2 * heavy[low]);
            if (best == -1 || d < *diff) best = i + 1, *diff = d;
        }
    }
    free(order);
    free(par);
    free(up);
    free(heavy);
    free(rooms);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* load = (int*)malloc(n * sizeof(int));
    int* pump = (int*)malloc(n * sizeof(int));
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &load[i]);
    for (int i = 0; i < n; i++) scanf("%d", &pump[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    int d;
    int cable = best_cut(n, load, pump, u, v, &d);
    if (cable == -1) printf("-1\n");
    else printf("%d %d\n", cable, d);
    return 0;
}
