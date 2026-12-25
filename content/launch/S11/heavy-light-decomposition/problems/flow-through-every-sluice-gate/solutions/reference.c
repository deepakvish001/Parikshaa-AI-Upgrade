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

typedef struct {
    long long add, low, high;
} Gate;

static int base_;
static Gate *ahead_, *back_;

static long long pass(const Gate* g, long long x) {
    x += g->add;
    if (x < g->low) x = g->low;
    if (x > g->high) x = g->high;
    return x;
}

static Gate join(const Gate* first, const Gate* then) {
    Gate g = {first->add + then->add, pass(then, first->low), pass(then, first->high)};
    return g;
}

static int cover(int left, int right, int* nodes) {
    int count = 0, late = 0, tail[64];
    for (left += base_, right += base_ + 1; left < right; left >>= 1, right >>= 1) {
        if (left & 1) nodes[count++] = left++;
        if (right & 1) tail[late++] = --right;
    }
    while (late > 0) nodes[count++] = tail[--late];
    return count;
}
/* gates[i] = {add, low, high} for i = 1..n. query[j] is {1, u, add, low, high} or {2, u, v, x}. Returns the number of answers. */
int through_gates(int n, const int* parent, const int (*gates)[3], int q, const int (*query)[5], long long* answer) {
    Hld h = decompose(n, parent);
    base_ = 1;
    while (base_ <= n) base_ *= 2;
    ahead_ = (Gate*)malloc(2 * base_ * sizeof(Gate));
    back_ = (Gate*)malloc(2 * base_ * sizeof(Gate));
    Gate open = {0, -1000000000000000000LL, 1000000000000000000LL};
    for (int i = 0; i < 2 * base_; i++) ahead_[i] = back_[i] = open;
    for (int v = 1; v <= n; v++) {
        Gate g = {gates[v][0], gates[v][1], gates[v][2]};
        ahead_[base_ + h.pos[v]] = back_[base_ + h.pos[v]] = g;
    }
    for (int i = base_ - 1; i > 0; i--) {
        ahead_[i] = join(&ahead_[2 * i], &ahead_[2 * i + 1]);
        back_[i] = join(&back_[2 * i + 1], &back_[2 * i]);
    }
    int count = 0, rising[64][2], falling[64][2], nodes[128];
    for (int k = 0; k < q; k++) {
        int u = query[k][1];
        if (query[k][0] == 1) {
            int i = base_ + h.pos[u];
            Gate g = {query[k][2], query[k][3], query[k][4]};
            ahead_[i] = back_[i] = g;
            for (i >>= 1; i > 0; i >>= 1) {
                ahead_[i] = join(&ahead_[2 * i], &ahead_[2 * i + 1]);
                back_[i] = join(&back_[2 * i + 1], &back_[2 * i]);
            }
            continue;
        }
        int v = query[k][2];
        long long x = query[k][3];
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
        for (int j = 0; j < ups; j++)
            for (int i = cover(rising[j][0], rising[j][1], nodes) - 1; i >= 0; i--) x = pass(&back_[nodes[i]], x);
        for (int j = downs - 1; j >= 0; j--) {
            int got = cover(falling[j][0], falling[j][1], nodes);
            for (int i = 0; i < got; i++) x = pass(&ahead_[nodes[i]], x);
        }
        answer[count++] = x;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int(*gates)[3] = calloc(n + 1, sizeof(*gates));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &gates[i][0], &gates[i][1], &gates[i][2]);
    int(*query)[5] = calloc(q, sizeof(*query));
    long long* answer = (long long*)calloc(q, sizeof(long long));
    for (int k = 0; k < q; k++) {
        scanf("%d", &query[k][0]);
        for (int j = 1; j <= (query[k][0] == 1 ? 4 : 3); j++) scanf("%d", &query[k][j]);
    }
    int count = through_gates(n, parent, (const int (*)[3])gates, q, (const int (*)[5])query, answer);
    for (int k = 0; k < count; k++) printf("%lld\n", answer[k]);
    return 0;
}
