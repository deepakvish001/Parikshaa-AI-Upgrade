#include <stdio.h>
#include <stdlib.h>

#define MAXN 120

static int n, k;
static int options[MAXN], day_of[MAXN];
static int deg[MAXN], adj[MAXN][MAXN];

static int bits(int x) {
    int c = 0;
    while (x) { c += x & 1; x >>= 1; }
    return c;
}

/* Place the `left` papers still without a day. Returns 1 when every paper has a day. */
static int fill(int left) {
    if (left == 0) return 1;
    /* Most constrained first: the unplaced paper with the fewest options (smaller number on a tie). */
    int v = -1;
    for (int u = 0; u < n; u++)
        if (day_of[u] == 0 && (v == -1 || bits(options[u]) < bits(options[v]))) v = u;
    for (int d = 1; d <= k; d++) {
        int bit = 1 << (d - 1);
        if (!(options[v] & bit)) continue;
        day_of[v] = d;
        /* Forward check: neighbours that are not placed lose day d. */
        int changed[MAXN], nc = 0, dead = 0;
        for (int t = 0; t < deg[v]; t++) {
            int u = adj[v][t];
            if (day_of[u] == 0 && (options[u] & bit)) {
                options[u] ^= bit;
                changed[nc++] = u;
                if (options[u] == 0) dead = 1;
            }
        }
        if (!dead && fill(left - 1)) return 1;
        for (int t = 0; t < nc; t++) options[changed[t]] |= bit;
        day_of[v] = 0;
    }
    return 0;
}

void plan_days(const int *allowed) {
    for (int v = 0; v < n; v++) {
        options[v] = allowed[v];
        day_of[v] = 0;
    }
    fill(n);
}

int main(void) {
    int m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int allowed[MAXN];
    for (int v = 0; v < n; v++) {
        int c;
        scanf("%d", &c);
        allowed[v] = 0;
        while (c--) {
            int d;
            scanf("%d", &d);
            allowed[v] |= 1 << (d - 1);
        }
    }
    for (int e = 0; e < m; e++) {
        int u, v;
        scanf("%d %d", &u, &v);
        u--, v--;
        adj[u][deg[u]++] = v;
        adj[v][deg[v]++] = u;
    }
    plan_days(allowed);
    for (int v = 0; v < n; v++) printf("%d%c", day_of[v], v + 1 < n ? ' ' : '\n');
    return 0;
}
