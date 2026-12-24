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

/* result[i] receives the feeder of gate i + 1. */
void feeders(int n, const int* u, const int* v, int* result) {
    int* order = (int*)malloc(n * sizeof(int));
    int* par = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    root_tree(n, 1, u, v, NULL, order, par, up);
    for (int i = 0; i < n; i++) result[i] = par[i + 1];
    free(order);
    free(par);
    free(up);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* result = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    feeders(n, u, v, result);
    for (int i = 0; i < n; i++) printf("%d ", result[i]);
    printf("\n");
    return 0;
}
