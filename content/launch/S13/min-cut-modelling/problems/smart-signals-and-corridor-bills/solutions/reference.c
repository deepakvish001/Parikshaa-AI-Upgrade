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
    int z;
    int signals[20];
    long long price[21];
} Corridor;

/* timer[1..n], smart[1..n]. Returns the smallest total. */
long long cheapest_setup(int n, int q, const long long* timer, const long long* smart, const Corridor* corridors) {
    Flow flow = flow_new(n + 2 + 20 * q, n + 420 * q);
    long long* own = (long long*)malloc((n + 1) * sizeof(long long));
    for (int v = 1; v <= n; v++) own[v] = smart[v];
    long long base = 0;
    int s = 0, t = n + 1, helper = n + 2;
    for (int i = 0; i < q; i++) {
        const Corridor* c = &corridors[i];
        base += c->price[0];
        long long slope = c->price[c->z] - c->price[c->z - 1];
        for (int x = 0; x < c->z; x++) own[c->signals[x]] += slope;
        for (int j = 1; j < c->z; j++) {
            long long w = 2 * c->price[j] - c->price[j - 1] - c->price[j + 1];
            if (w == 0) continue;
            flow_add(&flow, helper, t, w * j, 0);
            for (int x = 0; x < c->z; x++) flow_add(&flow, c->signals[x], helper, w, 0);
            helper++;
        }
    }
    for (int v = 1; v <= n; v++) {
        long long low = timer[v] < own[v] ? timer[v] : own[v];
        base += low;
        if (timer[v] > low) flow_add(&flow, s, v, timer[v] - low, 0);
        else if (own[v] > low) flow_add(&flow, v, t, own[v] - low, 0);
    }
    base += flow_run(&flow, s, t);
    free(own);
    flow_free(&flow);
    return base;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* timer = (long long*)calloc(n + 1, sizeof(long long));
    long long* smart = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &timer[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &smart[i]);
    Corridor* corridors = (Corridor*)malloc((q + 1) * sizeof(Corridor));
    for (int i = 0; i < q; i++) {
        Corridor* c = &corridors[i];
        scanf("%d", &c->z);
        for (int x = 0; x < c->z; x++) scanf("%d", &c->signals[x]);
        for (int x = 0; x <= c->z; x++) scanf("%lld", &c->price[x]);
    }
    printf("%lld\n", cheapest_setup(n, q, timer, smart, corridors));
    free(timer);
    free(smart);
    free(corridors);
    return 0;
}
