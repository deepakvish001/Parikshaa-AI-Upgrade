#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[60005], nxt[140005], to[140005], seen[60005], low[60005], comp[60005], stk[60005], work[60005];
static int edge_count;
static void edge(int u, int v) {
    to[edge_count] = v;
    nxt[edge_count] = head[u];
    head[u] = edge_count++;
}
static int by_value(const void* a, const void* b) { int x = *(const int*)a, y = *(const int*)b; return (x > y) - (x < y); }
static int consistent(int size) {
    int clock = 0, found = 0, top = 0, depth = 0;
    memset(seen, 0, size * sizeof(int));
    memset(comp, 0, size * sizeof(int));
    for (int root = 0; root < size; root++) {
        if (seen[root]) continue;
        seen[root] = low[root] = ++clock;
        stk[top++] = root;
        work[depth++] = root;
        while (depth > 0) {
            int u = work[depth - 1];
            if (head[u] >= 0) {
                int v = to[head[u]];
                head[u] = nxt[head[u]];
                if (!seen[v]) {
                    seen[v] = low[v] = ++clock;
                    stk[top++] = v;
                    work[depth++] = v;
                } else if (!comp[v] && seen[v] < low[u]) low[u] = seen[v];
                continue;
            }
            depth--;
            if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
            if (low[u] == seen[u]) {
                found++;
                while (1) {
                    int v = stk[--top];
                    comp[v] = found;
                    if (v == u) break;
                }
            }
        }
    }
    for (int x = 0; x < size; x += 2)
        if (comp[x] == comp[x + 1]) return 0;
    return 1;
}
/* Recipe r takes hours[r] and needs list[start[r]] .. list[start[r+1]-1]. Returns the hours, or -1. */
int shortest_day(int n, int m, const int* hours, const int* start, const int* list) {
    int total = start[2 * n];
    int* first = (int*)calloc(m + 2, sizeof(int));
    int* users = (int*)malloc((total + 1) * sizeof(int));
    int* values = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < total; i++) first[list[i] + 1]++;
    for (int t = 1; t <= m + 1; t++) first[t] += first[t - 1];
    int* filled = (int*)calloc(m + 1, sizeof(int));
    for (int lit = 0; lit < 2 * n; lit++)
        for (int i = start[lit]; i < start[lit + 1]; i++) users[first[list[i]] + filled[list[i]]++] = lit;
    memcpy(values, hours, 2 * n * sizeof(int));
    qsort(values, 2 * n, sizeof(int), by_value);
    int lo = 0, hi = 2 * n;
    while (lo < hi) {
        int mid = (lo + hi) / 2, limit = values[mid], size = 2 * n;
        memset(head, -1, sizeof(head));
        edge_count = 0;
        for (int lit = 0; lit < 2 * n; lit++)
            if (hours[lit] > limit) edge(lit, lit ^ 1);
        for (int t = 1; t <= m; t++) {
            if (first[t + 1] - first[t] < 2) continue;
            int before = users[first[t]];
            for (int i = first[t] + 1; i < first[t + 1]; i++) {
                int lit = users[i], some = size;
                size += 2;
                edge(before, lit ^ 1);
                edge(lit, before ^ 1);
                edge(before, some);
                edge(some ^ 1, before ^ 1);
                edge(lit, some);
                edge(some ^ 1, lit ^ 1);
                before = some;
            }
        }
        if (consistent(size)) hi = mid;
        else lo = mid + 1;
    }
    int answer = lo < 2 * n ? values[lo] : -1;
    free(first);
    free(users);
    free(values);
    free(filled);
    return answer;
}

int main(void) {
    static int hours[10005], start[10005], list[20005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < 2 * n; r++) {
        int k;
        scanf("%d %d", &hours[r], &k);
        start[r + 1] = start[r] + k;
        for (int i = start[r]; i < start[r + 1]; i++) scanf("%d", &list[i]);
    }
    printf("%d\n", shortest_day(n, m, hours, start, list));
    return 0;
}
