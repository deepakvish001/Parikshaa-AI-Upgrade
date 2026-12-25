#include <bits/stdc++.h>
using namespace std;

struct Step {
    long long add, lo, hi;
    long long apply(long long x) const { return min(hi, max(lo, x + add)); }
};

// first f, then g
Step then(const Step& f, const Step& g) { return {f.add + g.add, max(g.lo, f.lo + g.add), min(g.hi, f.hi + g.add)}; }

// a[v] for v = 1..n. An operation is {1, v, d, 0} or {2, u, v, x}.
vector<long long> foragerLoads(int n, long long c, const vector<long long>& a, const vector<pair<int, int>>& edges, const vector<array<long long, 4>>& ops) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : edges) near[u].push_back(v), near[v].push_back(u);
    vector<int> par(n + 1, 0), depth(n + 1, 0), order{1}, weight(n + 1, 1), heavy(n + 1, 0), head(n + 1), pos(n + 1);
    for (size_t k = 0; k < order.size(); k++) {
        int v = order[k];
        for (int w : near[v])
            if (w != par[v]) par[w] = v, depth[w] = depth[v] + 1, order.push_back(w);
    }
    for (int k = n - 1; k > 0; k--) {
        int v = order[k], p = par[v];
        weight[p] += weight[v];
        if (!heavy[p] || weight[v] > weight[heavy[p]]) heavy[p] = v;
    }
    int used = 0;
    for (int v : order)
        if (v == 1 || heavy[par[v]] != v)
            for (int w = v; w; w = heavy[w]) head[w] = v, pos[w] = used++;
    int base = 1;
    while (base < n) base *= 2;
    vector<Step> fwd(2 * base, {0, 0, c}), bwd(2 * base, {0, 0, c});
    auto pull = [&](int i) {
        fwd[i] = then(fwd[2 * i], fwd[2 * i + 1]);
        bwd[i] = then(bwd[2 * i + 1], bwd[2 * i]);
    };
    for (int v = 1; v <= n; v++) fwd[base + pos[v]] = bwd[base + pos[v]] = {a[v], 0, c};
    for (int i = base - 1; i > 0; i--) pull(i);
    auto run = [&](int left, int right, long long x, bool backward) {
        int first[40], last[40], f = 0, g = 0;
        for (int l = left + base, r = right + base + 1; l < r; l /= 2, r /= 2) {
            if (l & 1) first[f++] = l++;
            if (r & 1) last[g++] = --r;
        }
        if (backward) {
            for (int k = 0; k < g; k++) x = bwd[last[k]].apply(x);
            for (int k = f - 1; k >= 0; k--) x = bwd[first[k]].apply(x);
        } else {
            for (int k = 0; k < f; k++) x = fwd[first[k]].apply(x);
            for (int k = g - 1; k >= 0; k--) x = fwd[last[k]].apply(x);
        }
        return x;
    };
    vector<long long> answers;
    for (const auto& op : ops) {
        if (op[0] == 1) {
            int i = base + pos[op[1]];
            fwd[i] = bwd[i] = {op[2], 0, c};
            while (i > 1) {  // viz: update
                i /= 2;
                pull(i);
            }
            continue;
        }
        int u = op[1], v = op[2];
        long long x = op[3];
        vector<pair<int, int>> down;
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                x = run(pos[head[u]], pos[u], x, true);
                u = par[head[u]];
            } else {
                down.push_back({pos[head[v]], pos[v]});
                v = par[head[v]];
            }
        }
        if (pos[u] >= pos[v]) {
            x = run(pos[v], pos[u], x, true);  // viz: upward
        } else {
            x = run(pos[u], pos[v], x, false);  // viz: downward
        }
        for (int k = (int)down.size() - 1; k >= 0; k--) x = run(down[k].first, down[k].second, x, false);
        answers.push_back(x);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long c;
    cin >> n >> c >> q;
    vector<long long> a(n + 1, 0);
    for (int v = 1; v <= n; v++) cin >> a[v];
    vector<pair<int, int>> edges(n - 1);
    for (auto& [u, v] : edges) cin >> u >> v;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 2) cin >> op[3];
    }
    for (long long load : foragerLoads(n, c, a, edges, ops)) cout << load << '\n';
    return 0;
}
