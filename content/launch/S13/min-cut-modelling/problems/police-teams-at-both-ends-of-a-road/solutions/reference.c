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

typedef struct {
    int u, v, pay;
} Line;

/* junctions are 0..n-1; busy has m lines and rules has r lines. Returns the smallest total. */
long long cheapest_duty(int n, const int* a, const int* b, int m, const Line* busy, int r, const Line* rules) {
    int s = 2 * n, t = 2 * n + 1;
    Flow flow = flow_new(2 * n + 2, 3 * n + 2 * m + 2 * r);
    /* node i on the side of s: one team; node n + i on the side of t: one team */
    for (int i = 0; i < n; i++) {
        flow_add(&flow, i, t, a[i], 0);
        flow_add(&flow, s, n + i, a[i], 0);
        flow_add(&flow, i, n + i, b[i] - a[i], 0);
    }
    for (int i = 0; i < m; i++) {
        flow_add(&flow, n + busy[i].v, busy[i].u, busy[i].pay, 0);
        flow_add(&flow, n + busy[i].u, busy[i].v, busy[i].pay, 0);
    }
    for (int i = 0; i < r; i++) {
        flow_add(&flow, rules[i].v, rules[i].u, rules[i].pay, 0);
        flow_add(&flow, n + rules[i].u, n + rules[i].v, rules[i].pay, 0);
    }
    long long total = flow_run(&flow, s, t);
    flow_free(&flow);
    return total;
}

int main(void) {
    int n, m, r;
    if (scanf("%d %d %d", &n, &m, &r) != 3) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    Line* lines = (Line*)calloc(m + r + 1, sizeof(Line));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    for (int i = 0; i < m + r; i++) {
        scanf("%d %d %d", &lines[i].u, &lines[i].v, &lines[i].pay);
        lines[i].u--;
        lines[i].v--;
    }
    printf("%lld\n", cheapest_duty(n, a, b, m, lines, r, lines + m));
    free(a);
    free(b);
    free(lines);
    return 0;
}
