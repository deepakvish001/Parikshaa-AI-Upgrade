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

/* The node of "signal i turns green at second k or later". */
int node(int n, int K, int i, int k) {
    if (k <= 0) return 0;
    if (k > K) return n * K + 1;
    return (i - 1) * K + k;
}

/* cost[i][x] for i = 1..n, x = 0..K; links[a] is {i, j, d, w}. Returns the smallest sum. */
long long cheapest_timing(int n, int K, int** cost, int m, int (*links)[4]) {
    const long long INF = 100000000000000LL;
    Flow flow = flow_new(n * K + 2, n * (K + 1) + 2 * K * m);
    for (int i = 1; i <= n; i++) {
        for (int x = 0; x <= K; x++) {
            long long back = x > 0 && x < K ? INF : 0;
            flow_add(&flow, node(n, K, i, x), node(n, K, i, x + 1), cost[i][x], back);
        }
    }
    for (int a = 0; a < m; a++) {
        int i = links[a][0], j = links[a][1], d = links[a][2], w = links[a][3];
        for (int y = d + 1; y <= K; y++) flow_add(&flow, node(n, K, j, y), node(n, K, i, y - d), w, 0);
    }
    long long answer = flow_run(&flow, 0, n * K + 1);
    flow_free(&flow);
    return answer;
}

int main(void) {
    int n, m, K;
    if (scanf("%d %d %d", &n, &m, &K) != 3) return 0;
    int** cost = (int**)calloc(n + 1, sizeof(int*));
    for (int i = 1; i <= n; i++) {
        cost[i] = (int*)malloc((K + 1) * sizeof(int));
        for (int x = 0; x <= K; x++) scanf("%d", &cost[i][x]);
    }
    int(*links)[4] = malloc((m + 1) * sizeof(*links));
    for (int a = 0; a < m; a++) for (int k = 0; k < 4; k++) scanf("%d", &links[a][k]);
    printf("%lld\n", cheapest_timing(n, K, cost, m, links));
    for (int i = 1; i <= n; i++) free(cost[i]);
    free(cost);
    free(links);
    return 0;
}
