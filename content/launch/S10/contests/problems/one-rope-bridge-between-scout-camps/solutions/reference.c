#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[200005], depth[200005], head_[200005], line_[200005], where_[200005];
static int climb(int x, int k) {
    while (depth[x] - depth[head_[x]] < k) {
        k -= depth[x] - depth[head_[x]] + 1;
        x = up[head_[x]];
    }
    return line_[where_[x] - k];
}
static int first[100005], nxt[200005], to[200005], disc[100005], low[100005], from_[100005], held[100005], todo[100005];
static int kid[200005], sib[200005], order_[200005], sz[200005], wt[200005], heavy[200005], stack_[200005];
/* Trail i joins a[i], b[i]; hike i goes from s[i] to t[i]. Fill answer[0..q-1]. */
void bridge_choices(int n, int m, const int* a, const int* b, int q, const int* s, const int* t, long long* answer) {
    int e = 0;
    for (int x = 0; x <= n; x++) first[x] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = b[i];
        nxt[e] = first[a[i]];
        first[a[i]] = e++;
        to[e] = a[i];
        nxt[e] = first[b[i]];
        first[b[i]] = e++;
    }
    int clock = 1, blocks = n, hs = 0, ts = 1;
    disc[1] = low[1] = 1;
    todo[0] = 1;
    while (ts > 0) {
        int x = todo[ts - 1];
        if (first[x] >= 0) {
            int y = to[first[x]];
            first[x] = nxt[first[x]];
            if (!disc[y]) {
                disc[y] = low[y] = ++clock;
                from_[y] = x;
                held[hs++] = y;
                todo[ts++] = y;
            } else if (y != from_[x] && disc[y] < low[x]) {
                low[x] = disc[y];
            }
            continue;
        }
        ts--;
        int p = from_[x];
        if (!p) continue;
        if (low[x] < low[p]) low[p] = low[x];
        if (low[x] >= disc[p]) {
            up[++blocks] = p;
            while (1) {
                int y = held[--hs];
                up[y] = blocks;
                if (y == x) break;
            }
        }
    }
    for (int x = 2; x <= blocks; x++) {
        sib[x] = kid[up[x]];
        kid[up[x]] = x;
    }
    int got = 1;
    order_[0] = 1;
    for (int i = 0; i < blocks; i++)
        for (int y = kid[order_[i]]; y; y = sib[y]) {
            depth[y] = depth[order_[i]] + 1;
            order_[got++] = y;
        }
    for (int i = blocks - 1; i >= 0; i--) {
        int x = order_[i];
        sz[x] += x <= n;
        wt[x] += 1;
        sz[up[x]] += sz[x];
        wt[up[x]] += wt[x];
    }
    for (int i = 1; i < blocks; i++) {
        int x = order_[i];
        if (!heavy[up[x]] || wt[x] > wt[heavy[up[x]]]) heavy[up[x]] = x;
    }
    int top = 1, len = 0;
    stack_[0] = 1;
    while (top > 0) {
        int h = stack_[--top];
        for (int x = h; x; x = heavy[x]) {
            head_[x] = h;
            where_[x] = len;
            line_[len++] = x;
            for (int y = kid[x]; y; y = sib[y])
                if (y != heavy[x]) stack_[top++] = y;
        }
    }
    for (int i = 0; i < q; i++) {
        int from = s[i], goal = t[i], u = from, v = goal;
        while (head_[u] != head_[v]) {
            if (depth[head_[u]] > depth[head_[v]]) u = up[head_[u]];
            else v = up[head_[v]];
        }
        int meet = depth[u] < depth[v] ? u : v;
        int rise = depth[from] - depth[meet], dist = rise + depth[goal] - depth[meet];
        long long sides = 0;
        if (dist >= 4) {
            sides = 1;
            for (int k = 0; k < 2; k++) {
                int start = k ? goal : from, far = k ? from : goal, own = k ? dist - rise : rise;
                int near = own >= 1 ? climb(start, 1) : climb(far, dist - 1);
                int cut = own >= 2 ? climb(start, 2) : climb(far, dist - 2);
                sides *= up[near] == cut ? sz[near] : n - sz[cut];
            }
        }
        answer[i] = sides;
    }
}

int main(void) {
    static int a[100005], b[100005], s[100005], t[100005];
    static long long answer[100005];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &s[i], &t[i]);
    bridge_choices(n, m, a, b, q, s, t, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    return 0;
}
