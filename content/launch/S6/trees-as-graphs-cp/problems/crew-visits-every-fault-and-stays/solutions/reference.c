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

long long crew_metres(int n, int s, int k, const int* faults, const int* u, const int* v, const int* w) {
    int* order = (int*)malloc(n * sizeof(int));
    int* par = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    long long* dist = (long long*)calloc(n + 1, sizeof(long long));
    char* holds = (char*)calloc(n + 1, 1);
    root_tree(n, s, u, v, w, order, par, up);
    for (int i = 1; i < n; i++) dist[order[i]] = dist[par[order[i]]] + up[order[i]];
    for (int i = 0; i < k; i++) holds[faults[i]] = 1;
    long long total = 0, longest = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = order[i];
        if (holds[x]) {
            holds[par[x]] = 1;
            total += 2LL * up[x];
        }
    }
    for (int i = 0; i < k; i++)
        if (dist[faults[i]] > longest) longest = dist[faults[i]];
    free(order);
    free(par);
    free(up);
    free(dist);
    free(holds);
    return total - longest;
}

int main(void) {
    int n, s, k;
    if (scanf("%d %d %d", &n, &s, &k) != 3) return 0;
    int* faults = (int*)malloc(k * sizeof(int));
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &faults[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", crew_metres(n, s, k, faults, u, v, w));
    return 0;
}
