#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int p, q, r, k;
    int* stops;
} Company;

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

/* card[1..n], qr[1..n]; each company has p, q, r and k stops. Returns the smallest sum. */
long long cheapest_gates(int n, const int* card, const int* qr, int m, const Company* companies) {
    int edges = 2 * n + m;
    for (int j = 0; j < m; j++) edges += 2 * companies[j].k;
    Flow flow = flow_new(n + 2 * m + 2, edges);
    int s = 0, t = n + 2 * m + 1;
    for (int i = 1; i <= n; i++) {
        flow_add(&flow, s, i, qr[i], 0);
        flow_add(&flow, i, t, card[i], 0);
    }
    for (int j = 0; j < m; j++) {
        int first = n + 1 + 2 * j, second = first + 1;
        flow_add(&flow, second, first, companies[j].r, 0);
        for (int x = 0; x < companies[j].k; x++) {
            flow_add(&flow, first, companies[j].stops[x], companies[j].p, 0);
            flow_add(&flow, companies[j].stops[x], second, companies[j].q, 0);
        }
    }
    long long answer = flow_run(&flow, s, t);
    flow_free(&flow);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* card = (int*)calloc(n + 1, sizeof(int));
    int* qr = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &card[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &qr[i]);
    Company* companies = (Company*)malloc((m + 1) * sizeof(Company));
    for (int j = 0; j < m; j++) {
        Company* c = &companies[j];
        scanf("%d %d %d %d", &c->p, &c->q, &c->r, &c->k);
        c->stops = (int*)malloc((c->k + 1) * sizeof(int));
        for (int x = 0; x < c->k; x++) scanf("%d", &c->stops[x]);
    }
    printf("%lld\n", cheapest_gates(n, card, qr, m, companies));
    for (int j = 0; j < m; j++) free(companies[j].stops);
    free(companies);
    free(card);
    free(qr);
    return 0;
}
