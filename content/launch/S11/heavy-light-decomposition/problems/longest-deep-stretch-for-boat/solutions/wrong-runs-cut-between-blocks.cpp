#include <bits/stdc++.h>
using namespace std;

struct Hld {
    vector<int> par, sz, heavy, dep, top, pos;
    Hld(int n, const vector<int>& parent) : par(parent), sz(n + 1, 1), heavy(n + 1, 0), dep(n + 1, 0), top(n + 1, 1), pos(n + 1, 1) {
        sz[0] = 0;
        for (int v = n; v > 1; v--) {
            int p = par[v];
            sz[p] += sz[v];
            if (sz[v] > sz[heavy[p]]) heavy[p] = v;
        }
        vector<int> room(n + 1, 0);
        room[1] = 2 + sz[heavy[1]];
        for (int v = 2; v <= n; v++) {
            int p = par[v];
            dep[v] = dep[p] + 1;
            if (heavy[p] == v) {
                pos[v] = pos[p] + 1;
                top[v] = top[p];
            } else {
                pos[v] = room[p];
                room[p] += sz[v];
                top[v] = v;
            }
            room[v] = pos[v] + 1 + sz[heavy[v]];
        }
    }
    int meet(int u, int v) const {
        while (top[u] != top[v]) {
            if (dep[top[u]] < dep[top[v]]) swap(u, v);
            u = par[top[u]];
        }
        return dep[u] < dep[v] ? u : v;
    }
};

struct Run {
    int len = 1, pre = 0, suf = 0, best = 0;
};

Run join(const Run& a, const Run& b) {
    return {a.len + b.len, a.pre < a.len ? a.pre : a.len + b.pre, b.suf < b.len ? b.suf : b.len + a.suf, max({a.best, b.best, a.suf + b.pre})};
}
// parent[i] and depth[i] for i = 2..n. Each query is {u, v, d}.
vector<int> longestStretch(int n, const vector<int>& parent, const vector<int>& depth, const vector<array<int, 3>>& queries) {
    Hld h(n, parent);
    int base = 1;
    while (base <= n) base *= 2;
    vector<Run> tree(2 * base);
    for (int i = base - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
    vector<int> canals;
    for (int v = 2; v <= n; v++) canals.push_back(v);
    sort(canals.begin(), canals.end(), [&](int a, int b) { return depth[a] > depth[b]; });
    vector<int> order(queries.size());
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return queries[a][2] > queries[b][2]; });
    vector<int> answers(queries.size());
    size_t at = 0;
    for (int k : order) {
        auto [u, v, d] = queries[k];
        while (at < canals.size() && depth[canals[at]] >= d) {
            int i = base + h.pos[canals[at++]];
            tree[i] = {1, 1, 1, 1};
            for (i >>= 1; i > 0; i >>= 1) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
        }
        vector<pair<int, int>> rising, falling;
        while (h.top[u] != h.top[v]) {
            if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
                rising.push_back({h.pos[h.top[u]], h.pos[u]});
                u = h.par[h.top[u]];
            } else {
                falling.push_back({h.pos[h.top[v]], h.pos[v]});
                v = h.par[h.top[v]];
            }
        }
        if (h.dep[u] >= h.dep[v]) rising.push_back({h.pos[v] + 1, h.pos[u]});
        else falling.push_back({h.pos[u] + 1, h.pos[v]});
        reverse(falling.begin(), falling.end());
        int run = 0, most = 0;
        auto walk = [&](int low, int high, bool up) {
            vector<int> nodes, late;
            for (int left = low + base, right = high + base + 1; left < right; left >>= 1, right >>= 1) {
                if (left & 1) nodes.push_back(left++);
                if (right & 1) late.push_back(--right);
            }
            nodes.insert(nodes.end(), late.rbegin(), late.rend());
            if (up) reverse(nodes.begin(), nodes.end());
            run = 0;
            for (int i : nodes) {
                const Run& r = tree[i];
                int head = up ? r.suf : r.pre, tail = up ? r.pre : r.suf;
                most = max({most, run + head, r.best});
                run = tail == r.len ? run + r.len : tail;
            }
        };
        for (auto [low, high] : rising) walk(low, high, true);
        for (auto [low, high] : falling) walk(low, high, false);
        answers[k] = most;  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), depth(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> depth[i];
    vector<array<int, 3>> queries(q);
    for (auto& query : queries) cin >> query[0] >> query[1] >> query[2];
    for (int answer : longestStretch(n, parent, depth, queries)) cout << answer << '\n';
    return 0;
}
