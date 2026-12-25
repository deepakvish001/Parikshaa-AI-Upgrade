#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Component number of every node; a component is numbered after all the ones it reaches. */
void components(int nodes, int m, const int* tail, const int* head, int* comp) {
    int* start = (int*)calloc(nodes + 1, sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    int* edge = (int*)malloc((nodes + 1) * sizeof(int));
    int* seen = (int*)calloc(nodes, sizeof(int));
    int* low = (int*)calloc(nodes, sizeof(int));
    int* held = (int*)malloc(nodes * sizeof(int));
    int* work = (int*)malloc(nodes * sizeof(int));
    for (int e = 0; e < m; e++) start[tail[e] + 1]++;
    for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
    for (int u = 0; u < nodes; u++) edge[u] = start[u];
    for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
    for (int u = 0; u < nodes; u++) {
        edge[u] = start[u];
        comp[u] = -1;
    }
    int timer = 0, parts = 0, kept = 0;
    for (int root = 0; root < nodes; root++) {
        if (seen[root]) continue;
        int depth = 0;
        work[depth++] = root;
        while (depth > 0) {
            int u = work[depth - 1];
            if (!seen[u]) {
                seen[u] = low[u] = ++timer;
                held[kept++] = u;
            }
            if (edge[u] < start[u + 1]) {
                int v = to[edge[u]++];
                if (!seen[v]) work[depth++] = v;
                else if (comp[v] < 0 && seen[v] < low[u]) low[u] = seen[v];
                continue;
            }
            depth--;
            if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
            if (low[u] == seen[u]) {
                int w;
                do {
                    w = held[--kept];
                    comp[w] = parts;
                } while (w != u);
                parts++;
            }
        }
    }
    free(start);
    free(to);
    free(edge);
    free(seen);
    free(low);
    free(held);
    free(work);
}

#define YES (-1)
#define NO (-2)
static int *tail, *head;
static int used, width, broken;

static int at_least(int i, int v) {
    return v <= 1 ? YES : v > width ? NO : 2 * (i * (width - 1) + v - 2);
}

static int neg(int p) {
    return p < 0 ? -3 - p : p ^ 1;
}

static void either(int p, int q) {
    if (p == YES || q == YES) return;
    if (p == NO && q == NO) {
        broken = 1;
        return;
    }
    if (p == NO) p = q;
    if (q == NO) q = p;
    tail[used] = p ^ 1;
    head[used++] = q;
    tail[used] = q ^ 1;
    head[used++] = p;
}

/* rules holds m groups t a b x y. Fill levels and return 1, or return 0 if there are none. */
int lamp_levels(int n, int K, int m, const int* rules, int* levels) {
    width = K;
    used = 0;
    broken = 0;
    size_t size = 2 * (size_t)(n + m) * K + 2;
    tail = (int*)malloc(size * sizeof(int));
    head = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < n; i++)
        for (int v = 2; v < K; v++) either(neg(at_least(i, v + 1)), at_least(i, v));
    for (int j = 0; j < m; j++) {
        int t = rules[5 * j], a = rules[5 * j + 1] - 1, b = rules[5 * j + 2] - 1, x = rules[5 * j + 3], y = rules[5 * j + 4];
        if (t == 4) {
            either(at_least(a, x), neg(at_least(b, y + 1)));
        } else {
            for (int v = 1; v <= K; v++) {
                if (t == 1) either(neg(at_least(a, v)), neg(at_least(b, x - v + 1)));
                else if (t == 2) either(at_least(a, v + 1), at_least(b, x - v));
                else either(neg(at_least(a, v)), at_least(b, v - x));
            }
        }
    }
    int nodes = 2 * n * (K - 1);
    int* comp = (int*)malloc((nodes + 1) * sizeof(int));
    components(nodes, used, tail, head, comp);
    int ok = !broken;
    for (int v = 0; v < nodes; v += 2)
        if (comp[v] == comp[v + 1]) ok = 0;
    for (int i = 0; i < n && ok; i++) {
        levels[i] = 1;
        for (int v = 2; v <= K; v++) levels[i] += comp[at_least(i, v)] < comp[at_least(i, v) + 1];
    }
    free(tail);
    free(head);
    free(comp);
    return ok;
}

int main(void) {
    int n, K, m;
    if (scanf("%d %d %d", &n, &K, &m) != 3) return 0;
    int* rules = (int*)malloc((5 * m + 1) * sizeof(int));
    int* levels = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < 5 * m; i++) scanf("%d", &rules[i]);
    if (!lamp_levels(n, K, m, rules, levels)) printf("NO");
    else
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", levels[i]);
    printf("\n");
    free(rules);
    free(levels);
    return 0;
}
