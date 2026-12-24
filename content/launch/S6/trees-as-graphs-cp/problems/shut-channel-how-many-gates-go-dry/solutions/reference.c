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

void dry_gates(int n, const int* u, const int* v, int q, const int* shut, int* answer) {
    int* order = (int*)malloc(n * sizeof(int));
    int* par = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    root_tree(n, 1, u, v, NULL, order, par, up);
    for (int i = 0; i <= n; i++) size[i] = 1;
    for (int i = n - 1; i > 0; i--) size[par[order[i]]] += size[order[i]];
    for (int i = 0; i < q; i++) {
        int a = u[shut[i] - 1], b = v[shut[i] - 1];
        answer[i] = par[b] == a ? size[b] : size[a];
    }
    free(order);
    free(par);
    free(up);
    free(size);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* shut = (int*)malloc(q * sizeof(int));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < q; i++) scanf("%d", &shut[i]);
    dry_gates(n, u, v, q, shut, answer);
    for (int i = 0; i < q; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
