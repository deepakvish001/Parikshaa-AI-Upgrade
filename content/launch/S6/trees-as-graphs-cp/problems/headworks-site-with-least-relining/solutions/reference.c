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

/* Returns the site and writes the metres of relining. */
int best_site(int n, int k, const int* sites, const int* u, const int* v, const int* len, int* metres) {
    int* id = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* par = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n - 1; i++) id[i] = i + 1;
    root_tree(n, 1, u, v, id, order, par, up);
    for (int j = 1; j < n; j++) {
        int x = order[j], i = up[x] - 1;
        if (v[i] == par[x]) cost[1] += len[i];
    }
    for (int j = 1; j < n; j++) {
        int x = order[j], i = up[x] - 1;
        cost[x] = cost[par[x]] + (u[i] == par[x] ? len[i] : -len[i]);
    }
    int site = sites[0];
    for (int j = 1; j < k; j++) {
        int s = sites[j];
        if (cost[s] < cost[site] || (cost[s] == cost[site] && s < site)) site = s;
    }
    *metres = cost[site];
    free(id);
    free(order);
    free(par);
    free(up);
    free(cost);
    return site;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* sites = (int*)malloc(k * sizeof(int));
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* len = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &sites[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &len[i]);
    int metres;
    int site = best_site(n, k, sites, u, v, len, &metres);
    printf("%d %d\n", site, metres);
    return 0;
}
