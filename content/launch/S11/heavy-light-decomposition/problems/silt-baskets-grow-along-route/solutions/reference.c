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
static long long *deep_, *b1_, *b2_, *b3_, *b4_;

static void put(int i, long long c, long long first, long long k, long long second) {
    for (; i <= n_; i += i & -i) {
        b1_[i] += c;
        b2_[i] += first;
        b3_[i] += k;
        b4_[i] += second;
    }
}

static void add(int low, int high, long long c, long long k) {
    put(low, c, c * low, k, k * deep_[low - 1]);
    put(high + 1, -c, -c * (high + 1), -k, -k * deep_[high]);
}

static long long total(int p) {
    long long a = 0, b = 0, c = 0, d = 0;
    for (int i = p; i > 0; i &= i - 1) {
        a += b1_[i];
        b += b2_[i];
        c += b3_[i];
        d += b4_[i];
    }
    return a * (p + 1) - b + c * deep_[p] - d;
}
/* parent[i] for i = 2..n. query[j] is {1, u, v, s}, {2, u, v, 0} or {3, u, 0, 0}. Returns the number of answers. */
int silt_baskets(int n, const int* parent, int q, const int (*query)[4], long long* answers) {
    Hld h = decompose(n, parent);
    n_ = n;
    deep_ = (long long*)calloc(n + 1, sizeof(long long));
    b1_ = (long long*)calloc(n + 1, sizeof(long long));
    b2_ = (long long*)calloc(n + 1, sizeof(long long));
    b3_ = (long long*)calloc(n + 1, sizeof(long long));
    b4_ = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) deep_[h.pos[v]] = h.dep[v];
    for (int p = 1; p <= n; p++) deep_[p] += deep_[p - 1];
    int count = 0, rising[64][2], falling[64][2];
    for (int k = 0; k < q; k++) {
        int kind = query[k][0], u = query[k][1], v = query[k][2], s = query[k][3];
        if (kind == 3) {
            answers[count++] = total(h.pos[u] + h.sz[u] - 1) - total(h.pos[u] - 1);
            continue;
        }
        int x = u, y = v, meeting, ups = 0, downs = 0;
        while (h.top[x] != h.top[y]) {
            if (h.dep[h.top[x]] >= h.dep[h.top[y]]) {
                rising[ups][0] = h.pos[h.top[x]];
                rising[ups++][1] = h.pos[x];
                x = h.par[h.top[x]];
            } else {
                falling[downs][0] = h.pos[h.top[y]];
                falling[downs++][1] = h.pos[y];
                y = h.par[h.top[y]];
            }
        }
        if (h.dep[x] >= h.dep[y]) {
            rising[ups][0] = h.pos[y];
            rising[ups++][1] = h.pos[x];
            meeting = y;
        } else {
            falling[downs][0] = h.pos[x] + 1;
            falling[downs++][1] = h.pos[y];
            rising[ups][0] = h.pos[x];
            rising[ups++][1] = h.pos[x];
            meeting = x;
        }
        if (kind == 1) {
            for (int i = 0; i < ups; i++) add(rising[i][0], rising[i][1], s + h.dep[u], -1);
            for (int i = 0; i < downs; i++) add(falling[i][0], falling[i][1], s + h.dep[u] - 2 * h.dep[meeting], 1);
        } else {
            long long answer = 0;
            for (int i = 0; i < ups; i++) answer += total(rising[i][1]) - total(rising[i][0] - 1);
            for (int i = 0; i < downs; i++) answer += total(falling[i][1]) - total(falling[i][0] - 1);
            answers[count++] = answer;
        }
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int(*query)[4] = calloc(q, sizeof(*query));
    long long* answers = (long long*)calloc(q, sizeof(long long));
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &query[k][0], &query[k][1]);
        if (query[k][0] < 3) scanf("%d", &query[k][2]);
        if (query[k][0] == 1) scanf("%d", &query[k][3]);
    }
    int count = silt_baskets(n, parent, q, (const int (*)[4])query, answers);
    for (int k = 0; k < count; k++) printf("%lld\n", answers[k]);
    return 0;
}
