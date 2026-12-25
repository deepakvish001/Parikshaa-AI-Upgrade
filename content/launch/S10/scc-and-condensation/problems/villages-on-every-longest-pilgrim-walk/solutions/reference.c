#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Tarjan without recursion. A road between two groups goes from the larger number to the smaller. */
static int make_groups(int n, int m, const int* from, const int* to, int* comp) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* seen = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* work = (int*)malloc((n + 1) * sizeof(int));
    int* held = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1, comp[v] = -1;
    for (int i = 0; i < m; i++) next[i] = head[from[i]], head[from[i]] = i;
    int timer = 0, total = 0, depth = 0, size = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = low[start] = ++timer;
        held[size++] = start;
        work[depth++] = start;
        while (depth > 0) {
            int u = work[depth - 1];
            if (head[u] >= 0) {
                int v = to[head[u]];
                head[u] = next[head[u]];
                if (!seen[v]) {
                    seen[v] = low[v] = ++timer;
                    held[size++] = v;
                    work[depth++] = v;
                } else if (comp[v] < 0 && seen[v] < low[u]) {
                    low[u] = seen[v];
                }
            } else {
                depth--;
                if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
                if (low[u] == seen[u]) {
                    int x;
                    do {
                        x = held[--size];
                        comp[x] = total;
                    } while (x != u);
                    total++;
                }
            }
        }
    }
    free(head), free(next), free(seen), free(low), free(work), free(held);
    return total;
}
/* Path i goes from from[i] to to[i]. Returns the best score and writes the count of villages on every best walk. */
int best_walk(int n, int m, const int* from, const int* to, int* forced_count) {
    int* comp = (int*)malloc((n + 1) * sizeof(int));
    int total = make_groups(n, m, from, to, comp);
    int* size = (int*)calloc(total, sizeof(int));
    int* head = (int*)malloc(total * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* down = (int*)calloc(total, sizeof(int));
    int* above = (int*)calloc(total, sizeof(int));
    int* up = (int*)calloc(total, sizeof(int));
    for (int c = 0; c < total; c++) head[c] = -1;
    for (int x = 1; x <= n; x++) size[comp[x]]++;
    for (int i = 0; i < m; i++) {
        int c = comp[from[i]];
        next[i] = head[c];
        head[c] = i;
    }
    for (int c = 0; c < total; c++) {
        int below = 0;
        for (int e = head[c]; e >= 0; e = next[e])
            if (comp[to[e]] != c && down[comp[to[e]]] > below) below = down[comp[to[e]]];
        down[c] = size[c] + below;
    }
    int best = 0;
    for (int c = total - 1; c >= 0; c--) {
        up[c] = size[c] + above[c];
        if (down[c] > best) best = down[c];
        for (int e = head[c]; e >= 0; e = next[e]) {
            int d = comp[to[e]];
            if (d != c && up[c] > above[d]) above[d] = up[c];
        }
    }
    int* cover = (int*)calloc(best + 1, sizeof(int));
    int* crowded = (int*)calloc(best + 1, sizeof(int));
    for (int c = 0; c < total; c++)
        if (up[c] + down[c] - size[c] == best) cover[up[c] - size[c]]++, cover[up[c]]--;
    int on = 0;
    for (int i = 0; i < best; i++) {
        on += cover[i];
        crowded[i + 1] = crowded[i] + (on > 1);
    }
    int forced = 0;
    for (int c = 0; c < total; c++)
        if (up[c] + down[c] - size[c] == best && crowded[up[c]] == crowded[up[c] - size[c]]) forced += size[c];
    free(comp), free(size), free(head), free(next), free(down), free(above), free(up), free(cover), free(crowded);
    *forced_count = forced;
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    int forced;
    int best = best_walk(n, m, from, to, &forced);
    printf("%d %d\n", best, forced);
    return 0;
}
