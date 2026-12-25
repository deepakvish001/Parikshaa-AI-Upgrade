#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    const int* par;
    int *sz, *heavy, *dep, *top, *pos;
} Hld;

static Hld decompose(int n, const int* parent) {
    Hld h;
    h.par = parent;
    h.sz = (int*)calloc(n + 1, sizeof(int));
    h.heavy = (int*)calloc(n + 1, sizeof(int));
    h.dep = (int*)calloc(n + 1, sizeof(int));
    h.top = (int*)calloc(n + 1, sizeof(int));
    h.pos = (int*)calloc(n + 1, sizeof(int));
    int* room = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) h.sz[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        h.sz[p] += h.sz[v];
        if (h.sz[v] > h.sz[h.heavy[p]]) h.heavy[p] = v;
    }
    h.top[1] = 1;
    h.pos[1] = 1;
    room[1] = 2 + h.sz[h.heavy[1]];
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        h.dep[v] = h.dep[p] + 1;
        if (h.heavy[p] == v) {
            h.pos[v] = h.pos[p] + 1;
            h.top[v] = h.top[p];
        } else {
            h.pos[v] = room[p];
            room[p] += h.sz[v];
            h.top[v] = v;
        }
        room[v] = h.pos[v] + 1 + h.sz[h.heavy[v]];
    }
    free(room);
    return h;
}

static int meet(const Hld* h, int u, int v) {
    while (h->top[u] != h->top[v]) {
        if (h->dep[h->top[u]] < h->dep[h->top[v]]) {
            int t = u;
            u = v;
            v = t;
        }
        u = h->par[h->top[u]];
    }
    return h->dep[u] < h->dep[v] ? u : v;
}

static int n_;
static long long *fen_, *value_;

static void put(int i, long long d) {
    for (; i <= n_; i += i & -i) fen_[i] += d;
}

static long long total(int i) {
    long long s = 0;
    for (; i > 0; i &= i - 1) s += fen_[i];
    return s;
}

static void change(const Hld* h, int w, long long x) {
    long long d = x - value_[w];
    value_[w] = x;
    put(h->pos[w], d);
    if (w > 1 && h->top[w] == w) put(h->pos[h->par[w]], d);
}
/* parent[i] for i = 2..n, water[i] for i = 1..n. query[j] is {1, w, x} or {2, u, v}. Returns the number of answers. */
int water_near_route(int n, const int* parent, const int* water, int q, const int (*query)[3], long long* answers) {
    Hld h = decompose(n, parent);
    n_ = n;
    fen_ = (long long*)calloc(n + 1, sizeof(long long));
    value_ = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) change(&h, v, water[v]);
    int count = 0;
    for (int k = 0; k < q; k++) {
        int u = query[k][1], v = query[k][2];
        if (query[k][0] == 1) {
            change(&h, u, v);
            continue;
        }
        long long answer = 0;
        while (h.top[u] != h.top[v]) {
            if (h.dep[h.top[u]] < h.dep[h.top[v]]) {
                int t = u;
                u = v;
                v = t;
            }
            int head = h.top[u];
            answer += total(h.pos[u]) - total(h.pos[head] - 1);
            answer += value_[h.heavy[u]];
            answer -= value_[head];
            u = h.par[head];
        }
        if (h.dep[u] > h.dep[v]) {
            int t = u;
            u = v;
            v = t;
        }
        answer += total(h.pos[v]) - total(h.pos[u] - 1);
        answer += value_[h.heavy[v]];
        answer += value_[h.par[u]];
        answers[count++] = answer;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* water = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &water[i]);
    int(*query)[3] = calloc(q, sizeof(*query));
    long long* answers = (long long*)calloc(q, sizeof(long long));
    for (int k = 0; k < q; k++) scanf("%d %d %d", &query[k][0], &query[k][1], &query[k][2]);
    int count = water_near_route(n, parent, water, q, (const int (*)[3])query, answers);
    for (int k = 0; k < count; k++) printf("%lld\n", answers[k]);
    return 0;
}
