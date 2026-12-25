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
    long long w;
    int k;
    int* stops;
} Line;

typedef struct {
    long long price;
    int a, b;
} Link;

static int dearer(const void* x, const void* y) {
    long long p = ((const Link*)x)->price, q = ((const Link*)y)->price;
    return p > q ? -1 : p < q;
}

/* The stops of a line are 0..n-1 in riding order. Fills answer[0..q-1]. */
void count_cheap_pairs(int n, int m, const Line* lines, int q, const long long* budgets, long long* answer) {
    int sections = 0;
    for (int i = 0; i < m; i++) sections += lines[i].k;
    Flow flow = flow_new(n, sections);
    for (int i = 0; i < m; i++) {
        int k = lines[i].k;
        const int* s = lines[i].stops;
        for (int j = 0; j < k; j++) flow_add(&flow, s[j], s[(j + 1) % k], lines[i].w, 0);
    }
    size_t bytes = 2 * sections * sizeof(long long);
    long long* fresh = (long long*)malloc(bytes);
    memcpy(fresh, flow.cap, bytes);
    int* boss = (int*)calloc(n, sizeof(int));
    int* side = (int*)calloc(n, sizeof(int));
    int* todo = (int*)calloc(n, sizeof(int));
    Link* links = (Link*)calloc(n, sizeof(Link));
    for (int a = 1; a < n; a++) {
        memcpy(flow.cap, fresh, bytes);
        links[a - 1].price = flow_run(&flow, a, boss[a]);
        links[a - 1].a = a;
        links[a - 1].b = boss[a];
        memset(side, 0, n * sizeof(int));
        side[a] = 1;
        int left = 1;
        todo[0] = a;
        while (left > 0) {
            int u = todo[--left];
            for (int e = flow.first[u]; e != -1; e = flow.next[e]) {
                if (flow.cap[e] > 0 && !side[flow.to[e]]) {
                    side[flow.to[e]] = 1;
                    todo[left++] = flow.to[e];
                }
            }
        }
        for (int b = a + 1; b < n; b++) if (side[b] && boss[b] == boss[a]) boss[b] = a;
    }
    /* join the tree edges from the dearest to the cheapest */
    qsort(links, n - 1, sizeof(Link), dearer);
    int* group = (int*)calloc(n, sizeof(int));
    long long* many = (long long*)calloc(n, sizeof(long long));
    long long* upto = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) {
        group[i] = i;
        many[i] = 1;
    }
    for (int i = 0; i < n - 1; i++) {
        int x = links[i].a, y = links[i].b;
        while (group[x] != x) x = group[x];
        while (group[y] != y) y = group[y];
        if (many[x] < many[y]) {
            int t = x;
            x = y;
            y = t;
        }
        upto[i] = 2 * many[x] * many[y];
        group[y] = x;
        many[x] += many[y];
    }
    for (int i = n - 2; i >= 0; i--) upto[i] += upto[i + 1];
    for (int i = 0; i < q; i++) {
        int low = 0, high = n - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (links[mid].price <= budgets[i]) high = mid;
            else low = mid + 1;
        }
        answer[i] = upto[low];
    }
    free(fresh);
    free(boss);
    free(side);
    free(todo);
    free(links);
    free(group);
    free(many);
    free(upto);
    flow_free(&flow);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    Line* lines = (Line*)calloc(m, sizeof(Line));
    for (int i = 0; i < m; i++) {
        scanf("%lld %d", &lines[i].w, &lines[i].k);
        lines[i].stops = (int*)calloc(lines[i].k, sizeof(int));
        for (int j = 0; j < lines[i].k; j++) {
            scanf("%d", &lines[i].stops[j]);
            lines[i].stops[j]--;
        }
    }
    long long* budgets = (long long*)calloc(q, sizeof(long long));
    long long* answer = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld", &budgets[i]);
    count_cheap_pairs(n, m, lines, q, budgets, answer);
    for (int i = 0; i < q; i++) printf("%lld%c", answer[i], i + 1 < q ? ' ' : '\n');
    for (int i = 0; i < m; i++) free(lines[i].stops);
    free(lines);
    free(budgets);
    free(answer);
    return 0;
}
