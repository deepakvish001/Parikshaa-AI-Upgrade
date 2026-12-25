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
static long long *one_, *two_;

static void put(long long* tree, int i, long long value) {
    for (; i <= n_; i += i & -i) tree[i] += value;
}

static void add(int low, int high, long long x) {
    put(one_, low, x);
    put(one_, high + 1, -x);
    put(two_, low, x * (low - 1));
    put(two_, high + 1, -x * high);
}

static long long total(int p) {
    long long a = 0, b = 0;
    for (int i = p; i > 0; i &= i - 1) {
        a += one_[i];
        b += two_[i];
    }
    return a * p - b;
}

static int fits(long long limit) {
    int p = 0, highest = 1;
    long long a = 0, b = 0;
    while (highest * 2 <= n_) highest *= 2;
    for (int step = highest; step > 0; step >>= 1) {
        int nxt = p + step;
        if (nxt <= n_ && (a + one_[nxt]) * nxt - (b + two_[nxt]) <= limit) {
            p = nxt;
            a += one_[nxt];
            b += two_[nxt];
        }
    }
    return p;
}
/* parent[i] for i = 2..n, need[i] for i = 1..n. query[j] is {1, u, v, w} or {2, u, x, 0}. Writes the answers, returns how many. */
int water_runs_out(int n, const int* parent, const int* need, int q, const long long (*query)[4], int* answer_list) {
    Hld h = decompose(n, parent);
    int* node = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) node[h.pos[v]] = v;
    n_ = n;
    one_ = (long long*)calloc(n + 2, sizeof(long long));
    two_ = (long long*)calloc(n + 2, sizeof(long long));
    for (int v = 1; v <= n; v++) add(h.pos[v], h.pos[v], need[v]);
    int count = 0;
    int rising[64][2], falling[64][2];
    for (int k = 0; k < q; k++) {
        int u = (int)query[k][1];
        if (query[k][0] == 2) {
            add(h.pos[u], h.pos[u] + h.sz[u] - 1, query[k][2]);
            continue;
        }
        int v = (int)query[k][2];
        long long w = query[k][3];
        int ups = 0, downs = 0;
        while (h.top[u] != h.top[v]) {
            if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
                rising[ups][0] = h.pos[h.top[u]];
                rising[ups++][1] = h.pos[u];
                u = h.par[h.top[u]];
            } else {
                falling[downs][0] = h.pos[h.top[v]];
                falling[downs++][1] = h.pos[v];
                v = h.par[h.top[v]];
            }
        }
        if (h.dep[u] >= h.dep[v]) {
            rising[ups][0] = h.pos[v];
            rising[ups++][1] = h.pos[u];
        } else {
            falling[downs][0] = h.pos[u];
            falling[downs++][1] = h.pos[v];
        }
        int answer = 0;
        for (int i = 0; i < ups && answer == 0; i++) {
            long long upto = total(rising[i][1]), used = upto - total(rising[i][0] - 1);
            if (used > w) answer = node[fits(upto - w - 1) + 1];
            w -= used;
        }
        for (int i = downs - 1; i >= 0 && answer == 0; i--) {
            long long before = total(falling[i][0] - 1), used = total(falling[i][1]) - before;
            if (used > w) answer = node[fits(before + w) + 1];
            w -= used;
        }
        answer_list[count++] = answer;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* need = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &need[i]);
    long long(*query)[4] = calloc(q, sizeof(*query));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int k = 0; k < q; k++) {
        scanf("%lld %lld %lld", &query[k][0], &query[k][1], &query[k][2]);
        if (query[k][0] == 1) scanf("%lld", &query[k][3]);
    }
    int count = water_runs_out(n, parent, need, q, (const long long (*)[4])query, answer);
    for (int k = 0; k < count; k++) printf("%d\n", answer[k]);
    return 0;
}
