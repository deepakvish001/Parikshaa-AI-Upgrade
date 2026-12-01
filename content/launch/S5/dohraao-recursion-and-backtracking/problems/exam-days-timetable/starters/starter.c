#include <stdio.h>

#define MAXN 120

static int n, k;
static int deg[MAXN], adj[MAXN][MAXN]; /* adj[v][0..deg[v]-1]: papers that clash with v */
static int day_of[MAXN];

/* allowed[v]: bitmask of the free days of paper v (bit d - 1 for day d).
   Fill day_of[v] with the day of every paper (days count from 1). */
void plan_days(const int *allowed) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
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
