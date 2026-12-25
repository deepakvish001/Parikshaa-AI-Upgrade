#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 65536

typedef struct { int l, r, extra, id; } Ask;
static int step_[30001], state_[30001];
static const int* yr;
static int good, width_;

static void toggle(int x) {
    int y = yr[x], old = state_[y], now = old + step_[x];
    step_[x] = -step_[x];
    state_[y] = now;
    good += (now > 0 && now < M) - (old > 0 && old < M);
}

static int by_order(const void* p, const void* s) {
    const Ask* x = (const Ask*)p;
    const Ask* y = (const Ask*)s;
    int bx = x->l / width_, by = y->l / width_;
    if (bx != by) return bx - by;
    return bx % 2 ? y->r - x->r : x->r - y->r;
}

/* Room i has parent[i], year[i] and metal[i - 1]; routes are (u[i], v[i]). */
void balanced_years(int n, const int* parent, const int* year, const char* metal, int q, const int* u_, const int* v_, int* out) {
    static int child[30001], nxt[30001], first[30001], last[30001], tour[60000], order[30000], todo[60001];
    static int sz[30001], heavy[30001], head[30001], depth[30001];
    yr = year;
    for (int i = 2; i <= n; i++) {
        nxt[i] = child[parent[i]];
        child[parent[i]] = i;
    }
    int top = 0, len = 0, seen = 0;
    todo[top++] = 1;
    while (top > 0) {
        int x = todo[--top];
        if (x < 0) {
            last[-x] = len;
            tour[len++] = -x;
            continue;
        }
        first[x] = len;
        tour[len++] = x;
        order[seen++] = x;
        todo[top++] = -x;
        for (int c = child[x]; c != 0; c = nxt[c]) todo[top++] = c;
    }
    for (int i = 1; i <= n; i++) {
        sz[i] = 1;
        head[i] = 1;
    }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = parent[x];
        sz[p] += sz[x];
        if (!heavy[p] || sz[x] > sz[heavy[p]]) heavy[p] = x;
    }
    for (int i = 1; i < n; i++) {
        int x = order[i], p = parent[x];
        depth[x] = depth[p] + 1;
        head[x] = heavy[p] == x ? head[p] : x;
    }
    int root = 1;
    while ((root + 1) * (root + 1) <= q) root++;
    width_ = 2 * n / (root + 1) + 1;
    Ask* asks = (Ask*)malloc(q * sizeof(Ask));
    for (int i = 0; i < q; i++) {
        int u = u_[i], v = v_[i];
        int a = u, b = v;
        while (head[a] != head[b]) {
            if (depth[head[a]] < depth[head[b]]) {
                int t = a;
                a = b;
                b = t;
            }
            a = parent[head[a]];
        }
        int meet = depth[a] < depth[b] ? a : b;
        if (first[u] > first[v]) {
            int t = u;
            u = v;
            v = t;
        }
        asks[i].r = first[v];
        asks[i].l = meet == u ? first[u] : last[u];
        asks[i].extra = meet == u ? 0 : meet;
        asks[i].id = i;
    }
    qsort(asks, q, sizeof(Ask), by_order);
    for (int i = 1; i <= n; i++) step_[i] = (metal[i - 1] == 'G' ? M : -M) + 1;
    int left = 0, right = -1;
    for (int i = 0; i < q; i++) {
        Ask s = asks[i];
        while (left > s.l) toggle(tour[--left]);
        while (right < s.r) toggle(tour[++right]);
        while (left < s.l) toggle(tour[left++]);
        while (right > s.r) toggle(tour[right--]);
        if (s.extra) toggle(s.extra);
        out[s.id] = good;
        if (s.extra) toggle(s.extra);
    }
    free(asks);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int year[30001], parent[30001], u[25000], v[25000], out[25000];
    static char metal[30005];
    for (int i = 1; i <= n; i++) scanf("%d", &year[i]);
    scanf("%30000s", metal);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &u[i], &v[i]);
    balanced_years(n, parent, year, metal, q, u, v, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
