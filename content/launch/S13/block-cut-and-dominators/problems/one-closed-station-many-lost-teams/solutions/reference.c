#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *up, *jump_to, *depth, *when;

/* lowest common ancestor with one long jump a station */
static int meet(int a, int b) {
    if (depth[a] < depth[b]) {
        int t = a;
        a = b;
        b = t;
    }
    while (depth[a] > depth[b]) a = depth[jump_to[a]] >= depth[b] ? jump_to[a] : up[a];
    while (a != b) {
        int far = jump_to[a] != jump_to[b];
        a = far ? jump_to[a] : up[a];
        b = far ? jump_to[b] : up[b];
    }
    return a;
}

static int by_place(const void* a, const void* b) {
    return when[*(const int*)a] - when[*(const int*)b];
}

/* Track i goes from u[i] to v[i]. Crew i has k[i] teams, which stand one crew after the other in teams,
   and fails when r[i] of them are stuck. Writes the counts into answer. */
void risky_stations(int n, int m, const int* u, const int* v, int g, const int* k, const int* r, int* teams, int* answer) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* near = (int*)malloc((m + 1) * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* place = (int*)malloc((n + 1) * sizeof(int));
    up = (int*)calloc(n + 1, sizeof(int));
    jump_to = (int*)malloc((n + 1) * sizeof(int));
    depth = (int*)calloc(n + 1, sizeof(int));
    when = (int*)calloc(n + 1, sizeof(int));
    for (int a = 0; a <= n; a++) jump_to[a] = size[a] = place[a] = 1;
    for (int i = 0; i < m; i++) {
        start[u[i]]++;
        waiting[v[i]]++;
    }
    for (int a = 1; a <= n + 1; a++) start[a] += start[a - 1];
    for (int i = 0; i < m; i++) near[--start[u[i]]] = v[i];
    /* up[a]: the last station that all the routes to a pass, folded over the tracks into a */
    int seen = 1;
    order[0] = up[1] = 1;
    for (int i = 0; i < seen; i++) {
        int a = order[i];
        if (a != 1) {
            int p = up[a], j = jump_to[p];
            jump_to[a] = depth[p] - depth[j] == depth[j] - depth[jump_to[j]] ? jump_to[j] : p;
            depth[a] = depth[p] + 1;
        }
        for (int j = start[a]; j < start[a + 1]; j++) {
            int x = near[j];
            up[x] = up[x] ? meet(up[x], a) : a;
            if (--waiting[x] == 0) order[seen++] = x;
        }
    }
    /* when[a]: the place of a in a walk over the tree */
    for (int i = n - 1; i > 0; i--) size[up[order[i]]] += size[order[i]];
    for (int i = 1; i < n; i++) {
        int a = order[i], p = up[a];
        when[a] = place[p];
        place[p] += size[a];
        place[a] = when[a] + 1;
    }
    int* t = teams;
    for (int c = 0; c < g; c++) {
        qsort(t, k[c], sizeof(int), by_place);
        answer[c] = 0;
        for (int i = 0; i + r[c] - 1 < k[c]; i++) answer[c] += depth[meet(t[i], t[i + r[c] - 1])];
        for (int i = 0; i + r[c] < k[c]; i++) answer[c] -= depth[meet(t[i], t[i + r[c]])];
        t += k[c];
    }
    free(start);
    free(waiting);
    free(near);
    free(order);
    free(size);
    free(place);
    free(up);
    free(jump_to);
    free(depth);
    free(when);
}

int main(void) {
    int n, m, g, used = 0;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    scanf("%d", &g);
    int* k = (int*)malloc(g * sizeof(int));
    int* r = (int*)malloc(g * sizeof(int));
    int* answer = (int*)malloc(g * sizeof(int));
    int* teams = (int*)malloc(30001 * sizeof(int));
    for (int i = 0; i < g; i++) {
        scanf("%d %d", &k[i], &r[i]);
        for (int j = 0; j < k[i]; j++) scanf("%d", &teams[used++]);
    }
    risky_stations(n, m, u, v, g, k, r, teams, answer);
    for (int i = 0; i < g; i++) printf("%d\n", answer[i]);
    free(u);
    free(v);
    free(k);
    free(r);
    free(answer);
    free(teams);
    return 0;
}
