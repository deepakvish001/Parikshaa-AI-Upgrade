#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *par, *jump, *depth;

/* lowest common ancestor in the growing tree */
static int meet(int x, int y) {
    if (depth[x] < depth[y]) {
        int t = x;
        x = y;
        y = t;
    }
    while (depth[x] > depth[y]) x = depth[jump[x]] >= depth[y] ? jump[x] : par[x];
    while (x != y) {
        if (jump[x] != jump[y]) x = jump[x], y = jump[y];
        else x = par[x], y = par[y];
    }
    return x;
}

/* track i goes from eu[i] to ev[i]. answer[0..n-1] is for villages 1..n. */
void cut_off(int n, int m, const int* eu, const int* ev, int* answer) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc((m + 1) * sizeof(int));
    int* index = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* comp = malloc((n + 1) * sizeof(int));
    int* stack = malloc((n + 1) * sizeof(int));
    int* todo = malloc((n + 1) * sizeof(int));
    int* size = calloc(n, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = comp[i] = -1;
    for (int i = 0; i < m; i++) next[i] = head[eu[i]], head[eu[i]] = i;
    int timer = 0, top = 0, held = 0, total = 0;
    todo[top++] = 1;
    while (top > 0) {
        int u = todo[top - 1];
        if (!index[u]) {
            index[u] = low[u] = ++timer;
            stack[held++] = u;
        }
        if (head[u] >= 0) {
            int v = ev[head[u]];
            head[u] = next[head[u]];
            if (!index[v]) todo[top++] = v;
            else if (comp[v] < 0 && index[v] < low[u]) low[u] = index[v];
            continue;
        }
        top--;
        if (low[u] == index[u]) {
            int x;
            do {
                x = stack[--held];
                comp[x] = total;
                size[total]++;
            } while (x != u);
            total++;
        }
        if (top > 0 && low[u] < low[todo[top - 1]]) low[todo[top - 1]] = low[u];
    }

    int* first = malloc(total * sizeof(int));
    int* link = malloc((m + 1) * sizeof(int));
    int* from = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < total; i++) first[i] = -1;
    int arcs = 0;
    for (int i = 0; i < m; i++) {
        int a = comp[eu[i]], b = comp[ev[i]];
        if (a >= 0 && a != b) {
            from[arcs] = a;
            link[arcs] = first[b];
            first[b] = arcs++;
        }
    }
    par = malloc(total * sizeof(int));
    jump = malloc(total * sizeof(int));
    depth = calloc(total, sizeof(int));
    int* value = malloc(total * sizeof(int));
    int root = total - 1;
    par[root] = jump[root] = root;
    value[root] = size[root];
    for (int c = root - 1; c >= 0; c--) {
        int p = from[first[c]];
        for (int i = first[c]; i >= 0; i = link[i]) p = meet(p, from[i]);
        par[c] = p;
        depth[c] = depth[p] + 1;
        int a = jump[p];
        jump[c] = depth[p] - depth[a] == depth[a] - depth[jump[a]] ? jump[a] : p;
        value[c] = value[p] + size[c];
    }
    for (int x = 1; x <= n; x++) answer[x - 1] = comp[x] >= 0 ? value[comp[x]] : 0;
    free(head);
    free(next);
    free(index);
    free(low);
    free(comp);
    free(stack);
    free(todo);
    free(size);
    free(first);
    free(link);
    free(from);
    free(value);
    free(par);
    free(jump);
    free(depth);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* answer = malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    cut_off(n, m, u, v, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(u);
    free(v);
    free(answer);
    return 0;
}
