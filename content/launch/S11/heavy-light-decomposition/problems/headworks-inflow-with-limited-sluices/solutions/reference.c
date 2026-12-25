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
static long long *plus_, *roof_;
static int* bottom_;

static void pull(int i) {
    plus_[i] = plus_[2 * i] + plus_[2 * i + 1];
    long long lower = roof_[2 * i + 1] + plus_[2 * i];
    roof_[i] = roof_[2 * i] < lower ? roof_[2 * i] : lower;
}

static long long outflow(const Hld* h, int v) {
    int early[64], count = 0;
    long long y = 0;
    int left = h->pos[v] + base_, right = h->pos[bottom_[h->top[v]]] + base_ + 1;
    for (; left < right; left >>= 1, right >>= 1) {
        if (left & 1) early[count++] = left++;
        if (right & 1) {
            --right;
            y += plus_[right];
            if (y > roof_[right]) y = roof_[right];
        }
    }
    while (count > 0) {
        int i = early[--count];
        y += plus_[i];
        if (y > roof_[i]) y = roof_[i];
    }
    return y;
}
/* parent[v] for v = 2..n, spring and cap for v = 1..n. query[j] is {1, v, x}, {2, v, x} or {3, v, 0}. Returns the number of answers. */
int sluice_outflow(int n, const int* parent, long long* spring, long long* cap, int q, const long long (*query)[3], long long* answers) {
    Hld h = decompose(n, parent);
    base_ = 1;
    while (base_ <= n) base_ *= 2;
    plus_ = (long long*)calloc(2 * base_, sizeof(long long));
    roof_ = (long long*)malloc(2 * base_ * sizeof(long long));
    for (int i = 0; i < 2 * base_; i++) roof_[i] = 1000000000000000000LL;
    long long* light = (long long*)calloc(n + 1, sizeof(long long));
    long long* arriving = (long long*)calloc(n + 1, sizeof(long long));
    long long* value = (long long*)calloc(n + 1, sizeof(long long));
    bottom_ = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) bottom_[h.top[v]] = v;
    for (int v = n; v > 0; v--) {
        long long out = spring[v] + arriving[v];
        if (out > cap[v]) out = cap[v];
        arriving[h.par[v]] += out;
        if (h.top[v] == v) {
            value[v] = out;
            light[h.par[v]] += out;
        }
    }
    for (int v = 1; v <= n; v++) {
        plus_[base_ + h.pos[v]] = spring[v] + light[v];
        roof_[base_ + h.pos[v]] = cap[v];
    }
    for (int i = base_ - 1; i > 0; i--) pull(i);
    int count = 0;
    for (int k = 0; k < q; k++) {
        int v = (int)query[k][1];
        if (query[k][0] == 3) {
            answers[count++] = outflow(&h, v);
            continue;
        }
        if (query[k][0] == 1) spring[v] = query[k][2];
        else cap[v] = query[k][2];
        while (v > 0) {
            int i = base_ + h.pos[v];
            plus_[i] = spring[v] + light[v];
            roof_[i] = cap[v];
            for (i >>= 1; i > 0; i >>= 1) pull(i);
            int head = h.top[v];
            long long now = outflow(&h, head), change = now - value[head];
            value[head] = now;
            v = h.par[head];
            if (change == 0) break;
            light[v] += change;
        }
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    long long* spring = (long long*)calloc(n + 1, sizeof(long long));
    long long* cap = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &spring[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &cap[i]);
    long long(*query)[3] = calloc(q, sizeof(*query));
    long long* answers = (long long*)calloc(q, sizeof(long long));
    for (int k = 0; k < q; k++) {
        scanf("%lld %lld", &query[k][0], &query[k][1]);
        if (query[k][0] < 3) scanf("%lld", &query[k][2]);
    }
    int count = sluice_outflow(n, parent, spring, cap, q, (const long long (*)[3])query, answers);
    for (int k = 0; k < count; k++) printf("%lld\n", answers[k]);
    return 0;
}
