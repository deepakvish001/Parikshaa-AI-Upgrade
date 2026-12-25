#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int n, used;
    int *first, *next, *to, *level, *at, *line, *path;
    long long* cap;
} Flow;

Flow flow_new(int n, int edges) {
    Flow f;
    f.n = n;
    f.used = 0;
    f.first = (int*)malloc(n * sizeof(int));
    f.level = (int*)malloc(n * sizeof(int));
    f.at = (int*)malloc(n * sizeof(int));
    f.line = (int*)malloc(n * sizeof(int));
    f.path = (int*)malloc(n * sizeof(int));
    f.next = (int*)malloc((2 * edges + 1) * sizeof(int));
    f.to = (int*)malloc((2 * edges + 1) * sizeof(int));
    f.cap = (long long*)malloc((2 * edges + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) f.first[i] = -1;
    return f;
}

void flow_free(Flow* f) {
    free(f->first);
    free(f->level);
    free(f->at);
    free(f->line);
    free(f->path);
    free(f->next);
    free(f->to);
    free(f->cap);
}

void flow_half(Flow* f, int u, int v, long long c) {
    f->to[f->used] = v;
    f->cap[f->used] = c;
    f->next[f->used] = f->first[u];
    f->first[u] = f->used++;
}

void flow_add(Flow* f, int u, int v, long long c, long long back) {
    flow_half(f, u, v, c);
    flow_half(f, v, u, back);
}

long long flow_run(Flow* f, int s, int t) {
    long long total = 0;
    int *level = f->level, *at = f->at, *line = f->line, *path = f->path, *to = f->to;
    long long* cap = f->cap;
    while (1) {
        for (int i = 0; i < f->n; i++) {
            level[i] = -1;
            at[i] = f->first[i];
        }
        level[s] = 0;
        line[0] = s;
        int tail = 1;
        for (int i = 0; i < tail && level[t] < 0; i++) {
            int u = line[i];
            for (int e = f->first[u]; e != -1; e = f->next[e]) {
                if (cap[e] > 0 && level[to[e]] < 0) {
                    level[to[e]] = level[u] + 1;
                    line[tail++] = to[e];
                }
            }
        }
        if (level[t] < 0) return total;
        int len = 0, u = s;
        while (1) {
            if (u == t) {
                long long push = cap[path[0]];
                for (int i = 1; i < len; i++) if (cap[path[i]] < push) push = cap[path[i]];
                total += push;
                int cut = 0;
                for (int i = len - 1; i >= 0; i--) {
                    cap[path[i]] -= push;
                    cap[path[i] ^ 1] += push;
                    if (cap[path[i]] == 0) cut = i;
                }
                u = to[path[cut] ^ 1];
                len = cut;
                continue;
            }
            int e = at[u];
            while (e != -1 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = f->next[e];
            at[u] = e;
            if (e != -1) {
                path[len++] = e;
                u = to[e];
            } else if (len == 0) {
                break;
            } else {
                level[u] = -1;
                u = to[path[--len] ^ 1];
            }
        }
    }
}

/* Marks every junction joined to start; from = 0 follows the roads, from = 1 goes against them. */
char* visited(int n, int start, int m, int (*roads)[3], int from) {
    char* seen = (char*)calloc(n + 1, 1);
    seen[start] = 1;
    int changed = 1;
    while (changed) {
        changed = 0;
        for (int i = 0; i < m; i++) {
            if (seen[roads[i][from]] && !seen[roads[i][1 - from]]) {
                seen[roads[i][1 - from]] = 1;
                changed = 1;
            }
        }
    }
    return seen;
}

/* roads[i] is {u, v, c}, one-way from u to v. Returns the smallest cost or -1. */
long long cheapest_tolls(int n, int m, int (*roads)[3]) {
    const long long INF = 1000000000000000LL;
    char* from_exit = visited(n, 1, m, roads, 0);
    char* to_market = visited(n, n, m, roads, 1);
    Flow flow = flow_new(n + 1, m);
    for (int i = 0; i < m; i++) {
        int u = roads[i][0], v = roads[i][1];
        if (from_exit[u] && to_market[v]) flow_add(&flow, u, v, roads[i][2], INF);
    }
    long long answer = flow_run(&flow, 1, n);
    flow_free(&flow);
    free(from_exit);
    free(to_market);
    return answer < INF ? answer : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int(*roads)[3] = malloc((m + 1) * sizeof(*roads));
    for (int i = 0; i < m; i++) for (int k = 0; k < 3; k++) scanf("%d", &roads[i][k]);
    printf("%lld\n", cheapest_tolls(n, m, roads));
    free(roads);
    return 0;
}
