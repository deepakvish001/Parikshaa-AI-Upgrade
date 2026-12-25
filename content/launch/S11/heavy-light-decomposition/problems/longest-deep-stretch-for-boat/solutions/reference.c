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
    int len, pre, suf, best;
} Run;

static int base_, run_, most_;
static Run* tree_;
static const int* depth_;

static int bigger(int a, int b) {
    return a > b ? a : b;
}

static void settle(int i) {
    Run a = tree_[2 * i], b = tree_[2 * i + 1];
    tree_[i].len = a.len + b.len;
    tree_[i].pre = a.pre < a.len ? a.pre : a.len + b.pre;
    tree_[i].suf = b.suf < b.len ? b.suf : b.len + a.suf;
    tree_[i].best = bigger(bigger(a.best, b.best), a.suf + b.pre);
}

static void walk(int low, int high, int up) {
    int early[128], late[64], a = 0, b = 0;
    for (int left = low + base_, right = high + base_ + 1; left < right; left >>= 1, right >>= 1) {
        if (left & 1) early[a++] = left++;
        if (right & 1) late[b++] = --right;
    }
    while (b > 0) early[a++] = late[--b];
    for (int j = 0; j < a; j++) {
        Run r = tree_[early[up ? a - 1 - j : j]];
        int head = up ? r.suf : r.pre, tail = up ? r.pre : r.suf;
        most_ = bigger(most_, bigger(run_ + head, r.best));
        run_ = tail == r.len ? run_ + r.len : tail;
    }
}

typedef struct {
    int key, id;
} Item;

static int by_key(const void* a, const void* b) {
    return ((const Item*)b)->key - ((const Item*)a)->key;
}
/* parent[i] and depth[i] for i = 2..n. query[j] is {u, v, d}. Writes one answer for each query. */
void longest_stretch(int n, const int* parent, const int* depth, int q, const int (*query)[3], int* answer) {
    Hld h = decompose(n, parent);
    base_ = 1;
    while (base_ <= n) base_ *= 2;
    tree_ = (Run*)calloc(2 * base_, sizeof(Run));
    for (int i = base_; i < 2 * base_; i++) tree_[i].len = 1;
    for (int i = base_ - 1; i > 0; i--) settle(i);
    Item* canals = (Item*)malloc(n * sizeof(Item));
    Item* order = (Item*)malloc(q * sizeof(Item));
    for (int v = 2; v <= n; v++) {
        canals[v - 2].key = depth[v];
        canals[v - 2].id = v;
    }
    for (int k = 0; k < q; k++) {
        order[k].key = query[k][2];
        order[k].id = k;
    }
    qsort(canals, n - 1, sizeof(Item), by_key);
    qsort(order, q, sizeof(Item), by_key);
    int at = 0, rising[64][2], falling[64][2];
    for (int o = 0; o < q; o++) {
        int k = order[o].id;
        int u = query[k][0], v = query[k][1], d = query[k][2];
        while (at < n - 1 && canals[at].key >= d) {
            int i = base_ + h.pos[canals[at++].id];
            tree_[i].pre = tree_[i].suf = tree_[i].best = 1;
            for (i >>= 1; i > 0; i >>= 1) settle(i);
        }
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
            rising[ups][0] = h.pos[v] + 1;
            rising[ups++][1] = h.pos[u];
        } else {
            falling[downs][0] = h.pos[u] + 1;
            falling[downs++][1] = h.pos[v];
        }
        run_ = 0;
        most_ = 0;
        for (int j = 0; j < ups; j++) walk(rising[j][0], rising[j][1], 1);
        for (int j = downs - 1; j >= 0; j--) walk(falling[j][0], falling[j][1], 0);
        answer[k] = most_;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &depth[i]);
    int(*query)[3] = calloc(q, sizeof(*query));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d %d", &query[k][0], &query[k][1], &query[k][2]);
    longest_stretch(n, parent, depth, q, (const int (*)[3])query, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
