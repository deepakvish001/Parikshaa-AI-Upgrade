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

static int implies(int* tail, int* head, int m, int p, int q) {
    tail[m] = p;
    head[m++] = q;
    tail[m] = q ^ 1;
    head[m++] = p ^ 1;
    return m;
}

/* choices holds u v of each actor, clashes holds c d. Fill picked and return 1, or return 0 if it cannot be done. */
int pick_pagdis(int n, int k, const int* choices, int r, const int* clashes, int* picked) {
    int size = 12 * n + 2 * r;
    int* tail = (int*)malloc(size * sizeof(int));
    int* head = (int*)malloc(size * sizeof(int));
    int* last = (int*)malloc((k + 1) * sizeof(int));
    for (int c = 0; c <= k; c++) last[c] = -1;
    int m = 0, fresh = n;
    for (int i = 0; i < n; i++) {
        for (int side = 0; side < 2; side++) {
            int take = 2 * i + side, c = choices[2 * i + side], seen = 2 * fresh++;
            m = implies(tail, head, m, take, seen);
            if (last[c] >= 0) {
                m = implies(tail, head, m, last[c], seen);
                m = implies(tail, head, m, last[c], take ^ 1);
            }
            last[c] = seen;
        }
    }
    for (int i = 0; i < r; i++) {
        int c = clashes[2 * i], d = clashes[2 * i + 1];
        if (last[c] >= 0 && last[d] >= 0) m = implies(tail, head, m, last[c], last[d] ^ 1);
    }
    int* comp = (int*)malloc(2 * fresh * sizeof(int));
    components(2 * fresh, m, tail, head, comp);
    int ok = 1;
    for (int v = 0; v < fresh; v++)
        if (comp[2 * v] == comp[2 * v + 1]) ok = 0;
    for (int i = 0; i < n && ok; i++) picked[i] = comp[2 * i] < comp[2 * i + 1] ? choices[2 * i] : choices[2 * i + 1];
    free(tail);
    free(head);
    free(last);
    free(comp);
    return ok;
}

int main(void) {
    int n, k, r;
    if (scanf("%d %d %d", &n, &k, &r) != 3) return 0;
    int* choices = (int*)malloc(2 * n * sizeof(int));
    int* clashes = (int*)malloc((2 * r + 1) * sizeof(int));
    int* picked = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &choices[i]);
    for (int i = 0; i < 2 * r; i++) scanf("%d", &clashes[i]);
    if (!pick_pagdis(n, k, choices, r, clashes, picked)) printf("NO");
    else
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", picked[i]);
    printf("\n");
    free(choices);
    free(clashes);
    free(picked);
    return 0;
}
