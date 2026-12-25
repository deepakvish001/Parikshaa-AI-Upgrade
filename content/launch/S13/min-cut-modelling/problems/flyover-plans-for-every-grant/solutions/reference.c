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

#define INF 1000000000000000LL

typedef struct {
    long long money, length;
} Line;

typedef struct {
    long long lo, hi;
    Line a, b;
} Part;

long long value_at(Line a, long long x) {
    return a.money + a.length * x;
}

/* the best set for grant x, as its line */
Line best_plan(Flow* flow, const long long* empty, int n, const long long* gain, const long long* km, long long x) {
    memcpy(flow->cap, empty, flow->used * sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long worth = gain[i] + km[i] * x;
        if (worth > 0) flow->cap[4 * i - 4] = worth;
        else flow->cap[4 * i - 2] = -worth;
    }
    flow_run(flow, 0, n + 1);
    int* built = flow->line;
    int* seen = flow->path;
    for (int i = 0; i < n + 2; i++) seen[i] = 0;
    built[0] = 0;
    seen[0] = 1;
    int tail = 1;
    Line line = {0, 0};
    for (int i = 0; i < tail; i++) {
        int u = built[i];
        line.money += gain[u];
        line.length += km[u];
        for (int e = flow->first[u]; e != -1; e = flow->next[e]) {
            if (flow->cap[e] > 0 && !seen[flow->to[e]]) {
                seen[flow->to[e]] = 1;
                built[tail++] = flow->to[e];
            }
        }
    }
    return line;
}

/* gain[1..n], km[1..n]; rule i is from[i] -> to[i]. Writes the q answers. */
void best_totals(int n, int m, int q, const long long* gain, const long long* km, const int* from, const int* to, const int* grants, long long* answer) {
    Flow flow = flow_new(n + 2, 2 * n + m);
    for (int i = 1; i <= n; i++) {
        flow_add(&flow, 0, i, 0, 0);
        flow_add(&flow, i, n + 1, 0, 0);
    }
    for (int i = 0; i < m; i++) flow_add(&flow, from[i], to[i], INF, 0);
    long long* empty = (long long*)malloc(flow.used * sizeof(long long));
    memcpy(empty, flow.cap, flow.used * sizeof(long long));
    long long low = grants[0], high = grants[0];
    for (int i = 0; i < q; i++) {
        if (grants[i] < low) low = grants[i];
        if (grants[i] > high) high = grants[i];
    }
    Part* todo = (Part*)malloc((n + 9) * 4 * sizeof(Part));
    long long* starts = (long long*)malloc((n + 9) * 16 * sizeof(long long));
    Line* lines = (Line*)malloc((n + 9) * 16 * sizeof(Line));
    int waiting = 0, used = 0;
    Line last = best_plan(&flow, empty, n, gain, km, high);
    Part whole = {low, high, best_plan(&flow, empty, n, gain, km, low), last};
    todo[waiting++] = whole;
    while (waiting > 0) {
        Part p = todo[--waiting];
        if (value_at(p.a, p.hi) == value_at(p.b, p.hi)) {
            starts[used] = p.lo;
            lines[used++] = p.a;
            continue;
        }
        if (value_at(p.a, p.lo) == value_at(p.b, p.lo)) {
            starts[used] = p.lo;
            lines[used++] = p.b;
            continue;
        }
        long long x = (p.a.money - p.b.money) / (p.b.length - p.a.length);
        if (x > p.lo) {
            Line c = best_plan(&flow, empty, n, gain, km, x);
            if (value_at(c, x) > value_at(p.a, x)) {
                Part right = {x, p.hi, c, p.b}, left = {p.lo, x, p.a, c};
                todo[waiting++] = right;
                todo[waiting++] = left;
                continue;
            }
        }
        starts[used] = p.lo;
        lines[used++] = p.a;
        x++;
        if (x < p.hi) {
            Line c = best_plan(&flow, empty, n, gain, km, x);
            if (value_at(c, x) > value_at(p.b, x)) {
                Part right = {x, p.hi, c, p.b};
                todo[waiting++] = right;
                continue;
            }
        }
        starts[used] = x;
        lines[used++] = p.b;
    }
    starts[used] = high;
    lines[used++] = last;
    for (int i = 0; i < q; i++) {
        int l = 0, r = used - 1;
        while (l < r) {
            int mid = (l + r + 1) / 2;
            if (starts[mid] <= grants[i]) l = mid;
            else r = mid - 1;
        }
        answer[i] = value_at(lines[l], grants[i]);
    }
    free(empty);
    free(todo);
    free(starts);
    free(lines);
    flow_free(&flow);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long* gain = (long long*)calloc(n + 2, sizeof(long long));
    long long* km = (long long*)calloc(n + 2, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &gain[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &km[i]);
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    int* grants = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &grants[i]);
    long long* answer = (long long*)malloc(q * sizeof(long long));
    best_totals(n, m, q, gain, km, from, to, grants, answer);
    for (int i = 0; i < q; i++) printf("%lld%c", answer[i], i + 1 < q ? ' ' : '\n');
    free(gain);
    free(km);
    free(from);
    free(to);
    free(grants);
    free(answer);
    return 0;
}
