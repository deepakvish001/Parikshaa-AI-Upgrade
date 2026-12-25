#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long g_start[8005], g_fin[8005];
static int g_noise[8005], g_order[8005], g_live[8005];
static int *g_from, *g_to, g_edges, g_cap;

static void edge(int x, int y) {
    if (g_edges == g_cap) {
        g_cap = g_cap ? g_cap * 2 : 4096;
        g_from = (int*)realloc(g_from, g_cap * sizeof(int));
        g_to = (int*)realloc(g_to, g_cap * sizeof(int));
    }
    g_from[g_edges] = x;
    g_to[g_edges++] = y;
}

static int by_start(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    if (g_start[x] != g_start[y]) return g_start[x] < g_start[y] ? -1 : 1;
    return x - y;
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return x < y ? -1 : x > y;
}

static int possible(int limit, int n) {
    for (int i = 0; i < n; i++)
        if (g_noise[2 * i] > limit && g_noise[2 * i + 1] > limit) return 0;
    int m = 0;
    for (int i = 0; i < 2 * n; i++)
        if (g_noise[g_order[i]] <= limit) g_live[m++] = g_order[i];
    int total = 2 * n + 2 * m;
    int* none = (int*)malloc((2 * m + 1) * sizeof(int));
    int* some = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int v = 0; v < m; v++) {
        none[v] = 2 * n + v;
        some[v] = 2 * n + m + v;
        none[m + v] = g_live[v] ^ 1;
        some[m + v] = g_live[v];
    }
    g_edges = 0;
    for (int v = 1; v < m; v++)
        for (int k = 2 * v; k <= 2 * v + 1; k++) {
            edge(none[v], none[k]);
            edge(some[k], some[v]);
        }
    for (int w = 0; w < 2 * n; w++)
        if (g_noise[w] > limit) edge(w, w ^ 1);
    for (int i = 0; i < m; i++) {
        int w = g_live[i];
        int lo = i + 1, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (g_start[g_live[mid]] <= g_fin[w]) lo = mid + 1;
            else hi = mid;
        }
        for (int left = i + 1 + m, right = lo + m; left < right; left >>= 1, right >>= 1) {
            if (left & 1) {
                edge(w, none[left]);
                edge(some[left], w ^ 1);
                left++;
            }
            if (right & 1) {
                right--;
                edge(w, none[right]);
                edge(some[right], w ^ 1);
            }
        }
    }
    int* head = (int*)calloc(total + 1, sizeof(int));
    int* next = (int*)malloc((g_edges + 1) * sizeof(int));
    int* at = (int*)malloc(total * sizeof(int));
    for (int e = 0; e < g_edges; e++) head[g_from[e] + 1]++;
    for (int i = 0; i < total; i++) head[i + 1] += head[i];
    memcpy(at, head, total * sizeof(int));
    for (int e = 0; e < g_edges; e++) next[at[g_from[e]]++] = g_to[e];
    memcpy(at, head, total * sizeof(int));
    int* seen = (int*)calloc(total, sizeof(int));
    int* low = (int*)calloc(total, sizeof(int));
    int* comp = (int*)malloc(total * sizeof(int));
    int* st = (int*)malloc(total * sizeof(int));
    int* path = (int*)malloc(total * sizeof(int));
    for (int i = 0; i < total; i++) comp[i] = -1;
    int clock = 0, parts = 0, size = 0, depth = 0;
    for (int root = 0; root < total; root++) {
        if (seen[root]) continue;
        seen[root] = low[root] = ++clock;
        st[size++] = root;
        path[depth++] = root;
        while (depth > 0) {
            int x = path[depth - 1];
            if (at[x] < head[x + 1]) {
                int y = next[at[x]++];
                if (!seen[y]) {
                    seen[y] = low[y] = ++clock;
                    st[size++] = y;
                    path[depth++] = y;
                } else if (comp[y] < 0 && seen[y] < low[x]) low[x] = seen[y];
                continue;
            }
            depth--;
            if (depth > 0 && low[x] < low[path[depth - 1]]) low[path[depth - 1]] = low[x];
            if (low[x] == seen[x]) {
                int y;
                do {
                    y = st[--size];
                    comp[y] = parts;
                } while (y != x);
                parts++;
            }
        }
    }
    int good = 1;
    for (int i = 0; i < n; i++)
        if (comp[2 * i] == comp[2 * i + 1]) good = 0;
    for (int v = 1; v < m; v++)
        if (comp[2 * n + v] == comp[2 * n + m + v]) good = 0;
    free(none), free(some), free(head), free(next), free(at);
    free(seen), free(low), free(comp), free(st), free(path);
    return good;
}

/* rows[5 * i ..] = d, a, p, b, q. Returns the smallest possible largest noise, or -1. */
int min_noise(int n, const int* rows) {
    static int values[8005];
    for (int i = 0; i < n; i++)
        for (int side = 0; side < 2; side++) {
            int w = 2 * i + side;
            g_start[w] = rows[5 * i + 1 + 2 * side];
            g_fin[w] = g_start[w] + rows[5 * i] - 1;
            g_noise[w] = rows[5 * i + 2 + 2 * side];
            values[w] = g_noise[w];
            g_order[w] = w;
        }
    qsort(g_order, 2 * n, sizeof(int), by_start);
    qsort(values, 2 * n, sizeof(int), by_value);
    int lo = 0, hi = 2 * n - 1;
    if (!possible(values[hi], n)) return -1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (possible(values[mid], n)) hi = mid;
        else lo = mid + 1;
    }
    return values[lo];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int rows[20005];
    for (int i = 0; i < 5 * n; i++) scanf("%d", &rows[i]);
    printf("%d\n", min_noise(n, rows));
    return 0;
}
