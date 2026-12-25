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
static int* tree_;

static int lowest(int left, int right) {
    int best = 2000000000;
    for (left += base_, right += base_ + 1; left < right; left >>= 1, right >>= 1) {
        if (left & 1) {
            if (tree_[left] < best) best = tree_[left];
            left++;
        }
        if (right & 1) {
            --right;
            if (tree_[right] < best) best = tree_[right];
        }
    }
    return best;
}

static int apart(const Hld* h, int u, int v) {
    return h->dep[u] + h->dep[v] - 2 * h->dep[meet(h, u, v)];
}

static int path_min(const Hld* h, int u, int v) {
    int best = 2000000000;
    while (h->top[u] != h->top[v]) {
        if (h->dep[h->top[u]] < h->dep[h->top[v]]) {
            int t = u;
            u = v;
            v = t;
        }
        int got = lowest(h->pos[h->top[u]], h->pos[u]);
        if (got < best) best = got;
        u = h->par[h->top[u]];
    }
    if (h->dep[u] > h->dep[v]) {
        int t = u;
        u = v;
        v = t;
    }
    int got = lowest(h->pos[u] + 1, h->pos[v]);
    return got < best ? got : best;
}
/* parent[i] and width[i] for i = 2..n. query[j] is {1, i, w} or {2, a, b, c, d}. Writes the answers and returns how many. */
int shared_narrowest(int n, const int* parent, const int* width, int q_count, int (*query)[5], int* answer) {
    Hld h = decompose(n, parent);
    base_ = 1;
    while (base_ <= n) base_ *= 2;
    tree_ = (int*)malloc(2 * base_ * sizeof(int));
    for (int i = 0; i < 2 * base_; i++) tree_[i] = 2000000000;
    for (int v = 2; v <= n; v++) tree_[base_ + h.pos[v]] = width[v];
    for (int i = base_ - 1; i > 0; i--) tree_[i] = tree_[2 * i] < tree_[2 * i + 1] ? tree_[2 * i] : tree_[2 * i + 1];
    int count = 0;
    for (int k = 0; k < q_count; k++) {
        if (query[k][0] == 1) {
            int i = base_ + h.pos[query[k][1]];
            tree_[i] = query[k][2];
            for (i >>= 1; i > 0; i >>= 1) tree_[i] = tree_[2 * i] < tree_[2 * i + 1] ? tree_[2 * i] : tree_[2 * i + 1];
            continue;
        }
        int a = query[k][1], b = query[k][2], c = query[k][3], d = query[k][4];
        int ends[4] = {meet(&h, a, c), meet(&h, a, d), meet(&h, b, c), meet(&h, b, d)};
        int both[4];
        int p = 0, q = 0;
        for (int j = 0; j < 4; j++) {
            int x = ends[j];
            both[j] = apart(&h, a, x) + apart(&h, x, b) == apart(&h, a, b) && apart(&h, c, x) + apart(&h, x, d) == apart(&h, c, d);
            if (both[j] && (p == 0 || h.dep[x] > h.dep[p])) p = x;
        }
        q = p;
        for (int j = 0; j < 4; j++)
            if (p != 0 && both[j] && apart(&h, p, ends[j]) > apart(&h, p, q)) q = ends[j];
        answer[count++] = p != q ? path_min(&h, p, q) : -1;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* width = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &width[i]);
    int(*query)[5] = calloc(q, sizeof(*query));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int k = 0; k < q; k++) {
        scanf("%d", &query[k][0]);
        for (int j = 1; j <= (query[k][0] == 1 ? 2 : 4); j++) scanf("%d", &query[k][j]);
    }
    int count = shared_narrowest(n, parent, width, q, query, answer);
    for (int k = 0; k < count; k++) printf("%d\n", answer[k]);
    return 0;
}
