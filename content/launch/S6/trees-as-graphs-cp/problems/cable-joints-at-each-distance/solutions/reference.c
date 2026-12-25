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

/* Writes the ring counts into counts (room for n) and returns how many rings there are. */
int ring_sizes(int n, int s, const int* u, const int* v, int* counts) {
    int* order = (int*)malloc(n * sizeof(int));
    int* par = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* ring = (int*)calloc(n + 1, sizeof(int));
    root_tree(n, s, u, v, NULL, order, par, up);
    for (int i = 0; i < n; i++) counts[i] = 0;
    counts[0] = 1;
    int last = 0;
    for (int i = 1; i < n; i++) {
        int joint = order[i];
        ring[joint] = ring[par[joint]] + 1;
        if (ring[joint] > last) last = ring[joint];
        counts[ring[joint]]++;
    }
    free(order);
    free(par);
    free(up);
    free(ring);
    return last + 1;
}

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* counts = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    int rings = ring_sizes(n, s, u, v, counts);
    for (int i = 0; i < rings; i++) printf("%d ", counts[i]);
    printf("\n");
    return 0;
}
