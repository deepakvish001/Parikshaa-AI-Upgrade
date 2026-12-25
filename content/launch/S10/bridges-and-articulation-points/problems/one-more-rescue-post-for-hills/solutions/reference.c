#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road e joins a[e] and b[e]. Returns the village and writes the number still exposed. */
int one_post(int n, int k, const int* posts, int m, const int* a, const int* b, int* left) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* at = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < m; e++) {
        to[2 * e] = b[e]; nxt[2 * e] = head[a[e]]; head[a[e]] = 2 * e;
        to[2 * e + 1] = a[e]; nxt[2 * e + 1] = head[b[e]]; head[b[e]] = 2 * e + 1;
    }
    for (int i = 0; i <= n; i++) at[i] = head[i];
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* via = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* st = (int*)malloc(n * sizeof(int));
    int start = posts[0], seen = 0, depth = 0;
    order[seen++] = start;
    tin[start] = low[start] = 1;
    via[start] = -1;
    st[depth++] = start;
    while (depth > 0) {
        int u = st[depth - 1];
        int x = at[u];
        if (x >= 0) {
            at[u] = nxt[x];
            int v = to[x], e = x / 2;
            if (!tin[v]) {
                order[seen++] = v;
                tin[v] = low[v] = seen;
                parent[v] = u;
                via[v] = e;
                st[depth++] = v;
            } else if (e != via[u] && tin[v] < low[u]) {
                low[u] = tin[v];
            }
        } else {
            depth--;
            if (parent[u] && low[u] < low[parent[u]]) low[parent[u]] = low[u];
        }
    }
    int* group = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n, sizeof(int));
    int* sz = (int*)calloc(n, sizeof(int));
    int* smallest = (int*)calloc(n, sizeof(int));
    int* has = (int*)calloc(n, sizeof(int));
    int* gain = (int*)calloc(n, sizeof(int));
    int total = 0;
    for (int i = 0; i < n; i++) {
        int u = order[i], p = parent[u];
        if (p && low[u] <= tin[p]) {
            group[u] = group[p];
        } else {
            group[u] = total;
            up[total] = p ? group[p] : 0;
            smallest[total] = u;
            total++;
        }
        int c = group[u];
        sz[c]++;
        if (u < smallest[c]) smallest[c] = u;
    }
    for (int i = 0; i < k; i++) has[group[posts[i]]] = 1;
    for (int c = total - 1; c > 0; c--)
        if (has[c]) has[up[c]] = 1;
    int exposed = 0, top = 0;
    for (int c = 0; c < total; c++)
        if (!has[c]) {
            gain[c] = gain[up[c]] + sz[c];
            exposed += sz[c];
            if (gain[c] > top) top = gain[c];
        }
    int village = n + 1;
    for (int c = 0; c < total; c++)
        if (gain[c] == top && smallest[c] < village) village = smallest[c];
    *left = exposed - top;
    free(head); free(at); free(nxt); free(to); free(tin); free(low); free(parent); free(via);
    free(order); free(st); free(group); free(up); free(sz); free(smallest); free(has); free(gain);
    return village;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* posts = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &posts[i]);
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int left;
    int village = one_post(n, k, posts, m, a, b, &left);
    printf("%d %d\n", village, left);
    free(posts); free(a); free(b);
    return 0;
}
