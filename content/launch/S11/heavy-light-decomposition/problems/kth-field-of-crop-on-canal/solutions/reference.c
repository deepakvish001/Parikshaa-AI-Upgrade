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

static int *spot_, *gate_;
static int left_, answer_;

static int bound_(int from, int to, int value) {
    while (from < to) {
        int mid = (from + to) / 2;
        if (spot_[mid] < value) from = mid + 1;
        else to = mid;
    }
    return from;
}

static int look(int from, int to, int low, int high, int up) {
    int lo = bound_(from, to, low), hi = bound_(from, to, high + 1);
    if (left_ <= hi - lo) {
        answer_ = gate_[spot_[up ? hi - left_ : lo + left_ - 1]];
        return 1;
    }
    left_ -= hi - lo;
    return 0;
}
/* parent[i] for i = 2..n and crop[i] for i = 1..n. query[j] is {a, b, c, k}. Writes one answer for each query. */
void kth_gates(int n, const int* parent, const int* crop, int q, const int (*query)[4], int* answer) {
    Hld h = decompose(n, parent);
    gate_ = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) gate_[h.pos[v]] = v;
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)calloc(n + 2, sizeof(int));
    for (int v = 1; v <= n; v++) start[crop[v] + 1]++;
    for (int c = 1; c <= n + 1; c++) start[c] += start[c - 1];
    memcpy(fill, start, (n + 2) * sizeof(int));
    spot_ = (int*)calloc(n + 1, sizeof(int));
    for (int p = 1; p <= n; p++) spot_[fill[crop[gate_[p]]]++] = p;
    int rising[64][2], falling[64][2];
    for (int i = 0; i < q; i++) {
        int u = query[i][0], v = query[i][1], c = query[i][2];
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
        answer_ = -1;
        left_ = query[i][3];
        int done = 0;
        for (int j = 0; j < ups && !done; j++) done = look(start[c], start[c + 1], rising[j][0], rising[j][1], 1);
        for (int j = downs - 1; j >= 0 && !done; j--) done = look(start[c], start[c + 1], falling[j][0], falling[j][1], 0);
        answer[i] = answer_;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* crop = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &crop[i]);
    int(*query)[4] = calloc(q, sizeof(*query));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 4; j++) scanf("%d", &query[i][j]);
    kth_gates(n, parent, crop, q, (const int (*)[4])query, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
