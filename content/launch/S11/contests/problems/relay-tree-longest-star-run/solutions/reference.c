#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
static int m_vals, top_run;
static int *vals, *len_at;
static void add_id(int k) {
    if (len_at[k]) return;
    int left = (k > 0 && vals[k - 1] == vals[k] - 1) ? len_at[k - 1] : 0;
    int right = (k + 1 < m_vals && vals[k + 1] == vals[k] + 1) ? len_at[k + 1] : 0;
    int size = left + 1 + right;
    len_at[k] = size;
    len_at[k - left] = size;
    len_at[k + right] = size;
    if (size > top_run) top_run = size;
}
/* parent[i] for i = 1..n-1 is the parent (0-based) of station i. Writes n lengths into out. */
void longest_runs(int n, const int* parent, const int* c, int* out) {
    int* size = (int*)malloc(n * sizeof(int));
    int* heavy = (int*)malloc(n * sizeof(int));
    int* head = (int*)malloc(n * sizeof(int));
    int* nxt = (int*)malloc(n * sizeof(int));
    int* tin = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc((2 * n + 5) * sizeof(int));
    int* id = (int*)malloc(n * sizeof(int));
    vals = (int*)malloc(n * sizeof(int));
    len_at = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) { size[i] = 1; heavy[i] = head[i] = nxt[i] = -1; vals[i] = c[i]; }
    qsort(vals, n, sizeof(int), cmp_int);
    m_vals = 0;
    for (int i = 0; i < n; i++)
        if (!m_vals || vals[m_vals - 1] != vals[i]) vals[m_vals++] = vals[i];
    for (int i = 0; i < n; i++) id[i] = (int)((int*)bsearch(&c[i], vals, m_vals, sizeof(int), cmp_int) - vals);
    for (int i = n - 1; i >= 1; i--) {
        int p = parent[i];
        size[p] += size[i];
        nxt[i] = head[p];
        head[p] = i;
        if (heavy[p] < 0 || size[i] > size[heavy[p]]) heavy[p] = i;
    }
    int top = 0, seen = 0;
    stack[top++] = 0;
    while (top) {
        int v = stack[--top];
        tin[v] = seen;
        order[seen++] = v;
        for (int u = head[v]; u >= 0; u = nxt[u]) stack[top++] = u;
    }
    top = 0;
    top_run = 0;
    stack[top++] = 0 * 4 + 1;
    while (top) {
        int code = stack[--top];
        int v = code >> 2, keep = (code >> 1) & 1, ready = code & 0;
        if (code >= 0 && (code & 1) == 1) {
            stack[top++] = v * 4 + keep * 2;
            if (heavy[v] >= 0) stack[top++] = heavy[v] * 4 + 3;
            for (int u = head[v]; u >= 0; u = nxt[u])
                if (u != heavy[v]) stack[top++] = u * 4 + 1;
            continue;
        }
        (void)ready;
        for (int u = head[v]; u >= 0; u = nxt[u])
            if (u != heavy[v])
                for (int k = tin[u]; k < tin[u] + size[u]; k++) add_id(id[order[k]]);
        add_id(id[v]);
        out[v] = top_run;
        if (!keep) {
            for (int k = tin[v]; k < tin[v] + size[v]; k++) len_at[id[order[k]]] = 0;
            top_run = 0;
        }
    }
    free(size); free(heavy); free(head); free(nxt); free(tin);
    free(order); free(stack); free(id); free(vals); free(len_at);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    int* parent = (int*)calloc(n, sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int i = 1; i < n; i++) { scanf("%d", &parent[i]); parent[i]--; }
    longest_runs(n, parent, c, out);
    for (int i = 0; i < n; i++) printf("%d%c", out[i], i + 1 < n ? ' ' : '\n');
    free(c); free(parent); free(out);
    return 0;
}
