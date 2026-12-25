#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* strong components of the arcs; arc i goes from[i] -> to[i] on track id[i] */
static int parts(int n, int arcs, const int* from, const int* to, const int* id, int skip_same, int* comp) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc((arcs + 1) * sizeof(int));
    int* index = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* via = malloc((n + 1) * sizeof(int));
    int* todo = malloc((n + 1) * sizeof(int));
    int* stack = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = via[i] = -1, comp[i] = 0;
    for (int i = 0; i < arcs; i++) next[i] = head[from[i]], head[from[i]] = i;
    int timer = 0, total = 0, size = 0;
    for (int start = 1; start <= n; start++) {
        if (index[start]) continue;
        int depth = 0;
        todo[depth++] = start;
        while (depth > 0) {
            int u = todo[depth - 1];
            if (!index[u]) {
                index[u] = low[u] = ++timer;
                stack[size++] = u;
            }
            if (head[u] >= 0) {
                int i = head[u];
                head[u] = next[i];
                int v = to[i], e = id[i];
                if (skip_same && e == via[u]) continue;
                if (!index[v]) {
                    via[v] = e;
                    todo[depth++] = v;
                } else if (!comp[v] && index[v] < low[u]) {
                    low[u] = index[v];
                }
                continue;
            }
            depth--;
            if (low[u] == index[u]) {
                total++;
                int x;
                do {
                    x = stack[--size];
                    comp[x] = total;
                } while (x != u);
            }
            if (depth > 0 && low[u] < low[todo[depth - 1]]) low[todo[depth - 1]] = low[u];
        }
    }
    free(head);
    free(next);
    free(index);
    free(low);
    free(via);
    free(todo);
    free(stack);
    return total;
}

/* track i: u[i], v[i], t[i] (1 one-way, 2 two-way). out = {circles, largest}. */
void yatra_plan(int n, int m, const int* u, const int* v, const int* t, int* out) {
    int* from = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* id = malloc((2 * m + 1) * sizeof(int));
    int* strong = malloc((n + 1) * sizeof(int));
    int* circle = malloc((n + 1) * sizeof(int));
    int* size = calloc(n + 1, sizeof(int));
    int arcs = 0;
    for (int e = 0; e < m; e++) {
        from[arcs] = u[e], to[arcs] = v[e], id[arcs++] = e;
        if (t[e] == 2) from[arcs] = v[e], to[arcs] = u[e], id[arcs++] = e;
    }
    parts(n, arcs, from, to, id, 0, strong);
    arcs = 0;
    for (int e = 0; e < m; e++) {
        if (strong[u[e]] != strong[v[e]]) continue;
        from[arcs] = u[e], to[arcs] = v[e], id[arcs++] = e;
        from[arcs] = v[e], to[arcs] = u[e], id[arcs++] = e;
    }
    int total = parts(n, arcs, from, to, id, 1, circle);
    int largest = 0;
    for (int x = 1; x <= n; x++)
        if (++size[circle[x]] > largest) largest = size[circle[x]];
    out[0] = total;
    out[1] = largest;
    free(from);
    free(to);
    free(id);
    free(strong);
    free(circle);
    free(size);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* t = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &t[i]);
    int out[2];
    yatra_plan(n, m, u, v, t, out);
    printf("%d %d\n", out[0], out[1]);
    free(u);
    free(v);
    free(t);
    return 0;
}
