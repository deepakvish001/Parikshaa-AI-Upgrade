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

static int base_;
static long long *full_, *value_;
static int* cover_;

static void settle(int i) {
    if (cover_[i] > 0) value_[i] = full_[i];
    else if (i < base_) value_[i] = value_[2 * i] + value_[2 * i + 1];
    else value_[i] = 0;
}

static void change(int low, int high, int delta) {
    if (low > high) return;
    for (int left = low + base_, right = high + base_ + 1; left < right; left >>= 1, right >>= 1) {
        if (left & 1) {
            cover_[left] += delta;
            settle(left++);
        }
        if (right & 1) {
            cover_[--right] += delta;
            settle(right);
        }
    }
    for (int i = (low + base_) >> 1; i > 0; i >>= 1) settle(i);
    for (int i = (high + base_) >> 1; i > 0; i >>= 1) settle(i);
}

static void route(const Hld* h, int u, int v, int delta) {
    while (h->top[u] != h->top[v]) {
        if (h->dep[h->top[u]] < h->dep[h->top[v]]) {
            int t = u;
            u = v;
            v = t;
        }
        change(h->pos[h->top[u]], h->pos[u], delta);
        u = h->par[h->top[u]];
    }
    if (h->dep[u] > h->dep[v]) {
        int t = u;
        u = v;
        v = t;
    }
    change(h->pos[u] + 1, h->pos[v], delta);
}
/* parent[i] and length[i] for i = 2..n. event[j] is {1, a, b} or {2, t, 0}. Writes the total after each event. */
void closed_length(int n, const int* parent, const int* length, int q, const int (*event)[3], long long* answer) {
    Hld h = decompose(n, parent);
    base_ = 1;
    while (base_ <= n) base_ *= 2;
    full_ = (long long*)calloc(2 * base_, sizeof(long long));
    value_ = (long long*)calloc(2 * base_, sizeof(long long));
    cover_ = (int*)calloc(2 * base_, sizeof(int));
    for (int v = 2; v <= n; v++) full_[base_ + h.pos[v]] = length[v];
    for (int i = base_ - 1; i > 0; i--) full_[i] = full_[2 * i] + full_[2 * i + 1];
    int* given = (int*)calloc(q + 1, sizeof(int));
    int count = 0;
    for (int k = 0; k < q; k++) {
        if (event[k][0] == 1) {
            given[count++] = k;
            route(&h, event[k][1], event[k][2], 1);
        } else {
            int at = given[event[k][1] - 1];
            route(&h, event[at][1], event[at][2], -1);
        }
        answer[k] = value_[1];
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    int(*event)[3] = calloc(q, sizeof(*event));
    long long* answer = (long long*)calloc(q, sizeof(long long));
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &event[k][0], &event[k][1]);
        if (event[k][0] == 1) scanf("%d", &event[k][2]);
    }
    closed_length(n, parent, length, q, (const int (*)[3])event, answer);
    for (int k = 0; k < q; k++) printf("%lld\n", answer[k]);
    return 0;
}
