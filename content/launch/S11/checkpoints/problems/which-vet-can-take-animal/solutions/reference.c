#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into out[i] the two characters for animal i and a closing zero. */
void vet_choices(int n, int m, const int* u, const int* v, char (*out)[3]) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* verts = (int*)malloc((n + 1) * sizeof(int));
    int* edges = (int*)calloc(n + 1, sizeof(int));
    int* came = (int*)malloc((n + 1) * sizeof(int));
    int* root_of = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int x = 0; x <= n; x++) head[x] = -1, came[x] = -1, verts[x] = 1;
    for (int i = 0; i < m; i++) {
        int ends[2] = {u[i], v[i]};
        for (int k = 0; k < 2; k++) {
            int e = 2 * i + k;
            to[e] = ends[1 - k];
            nxt[e] = head[ends[k]];
            head[ends[k]] = e;
            edges[ends[k]]++;
        }
    }
    int clock = 0;
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        tin[root] = low[root] = ++clock;
        root_of[root] = root;
        int top = 0;
        stack[top++] = root;
        while (top > 0) {
            int x = stack[top - 1];
            int e = head[x];
            if (e >= 0) {
                head[x] = nxt[e];
                int y = to[e];
                if ((e ^ 1) == came[x]) continue;
                if (tin[y]) {
                    if (tin[y] < low[x]) low[x] = tin[y];
                } else {
                    tin[y] = low[y] = ++clock;
                    came[y] = e;
                    root_of[y] = root;
                    stack[top++] = y;
                }
                continue;
            }
            top--;
            if (top > 0) {
                int p = stack[top - 1];
                if (low[x] < low[p]) low[p] = low[x];
                verts[p] += verts[x];
                edges[p] += edges[x];
            }
        }
    }
    for (int i = 0; i < m; i++) {
        int a = u[i], b = v[i];
        int first = 1, second = 1;
        int root = root_of[a];
        int total_v = verts[root], total_e = edges[root] / 2;
        int child = 0;
        if (came[b] >= 0 && came[b] / 2 == i) child = b;
        else if (came[a] >= 0 && came[a] / 2 == i) child = a;
        if (child && total_e >= total_v) {
            int parent = a + b - child;
            if (low[child] > tin[parent]) {
                int inside_v = verts[child];
                int inside_e = (edges[child] - 1) / 2;
                int give_parent = inside_e < inside_v ? 0 : 1;
                int give_child = total_e - inside_e - 1 < total_v - inside_v ? 0 : 1;
                first = child == a ? give_child : give_parent;
                second = child == a ? give_parent : give_child;
            }
        }
        out[i][0] = '0' + first;
        out[i][1] = '0' + second;
        out[i][2] = 0;
    }
    free(head);
    free(nxt);
    free(to);
    free(tin);
    free(low);
    free(verts);
    free(edges);
    free(came);
    free(root_of);
    free(stack);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    char(*out)[3] = malloc(m * sizeof(*out));
    vet_choices(n, m, u, v, out);
    for (int i = 0; i < m; i++) puts(out[i]);
    free(u);
    free(v);
    free(out);
    return 0;
}
