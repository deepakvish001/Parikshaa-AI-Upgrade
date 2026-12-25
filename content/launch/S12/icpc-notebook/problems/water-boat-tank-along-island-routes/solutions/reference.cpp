#include <bits/stdc++.h>
using namespace std;

struct Step { long long a, lo, hi; };
static Step joinSteps(const Step& f, const Step& g) {
    return {f.a + g.a, min(g.hi, max(g.lo, f.lo + g.a)), min(g.hi, max(g.lo, f.hi + g.a))};
}

// d[0] is island 1. An operation is {1, u, v, w} or {2, i, x, 0}.
vector<long long> tankLevels(int n, long long C, const vector<long long>& d, const vector<pair<int, int>>& routes,
                             const vector<array<long long, 4>>& ops) {
    vector<vector<int>> near(n + 1);
    for (auto& r : routes) { near[r.first].push_back(r.second); near[r.second].push_back(r.first); }
    vector<int> parent(n + 1), depth(n + 1), order = {1}, heavy(n + 1), weight(n + 1, 1), head(n + 1), place(n + 1);
    for (int k = 0; k < (int)order.size(); k++) {
        int x = order[k];
        for (int y : near[x])
            if (y != parent[x]) { parent[y] = x; depth[y] = depth[x] + 1; order.push_back(y); }
    }
    for (int k = n - 1; k > 0; k--) {
        int x = order[k], p = parent[x];
        weight[p] += weight[x];
        if (!heavy[p] || weight[x] > weight[heavy[p]]) heavy[p] = x;
    }
    int now = 0;
    for (int x : order) {
        if (head[x]) continue;
        for (int y = x; y; y = heavy[y]) { head[y] = x; place[y] = now++; }
    }
    int size = 1;
    while (size < n) size *= 2;
    vector<Step> up(2 * size, {0, 0, C}), down(2 * size, {0, 0, C});
    auto change = [&](int i, long long x) {
        int k = size + place[i];
        up[k] = down[k] = {x, 0, C};
        for (k /= 2; k; k /= 2) {
            down[k] = joinSteps(down[2 * k], down[2 * k + 1]);
            up[k] = joinSteps(up[2 * k + 1], up[2 * k]);
        }
    };
    auto pieces = [&](int left, int right) {
        vector<int> first, last;
        for (left += size, right += size + 1; left < right; left /= 2, right /= 2) {
            if (left & 1) first.push_back(left++);
            if (right & 1) last.push_back(--right);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        return first;
    };
    for (int i = 1; i <= n; i++) change(i, d[i - 1]);
    vector<long long> answers;
    for (auto& op : ops) {
        if (op[0] == 2) { change(op[1], op[2]); continue; }
        int u = op[1], v = op[2];
        long long w = op[3];
        vector<pair<int, int>> rise, fall;
        while (head[u] != head[v]) {
            if (depth[head[u]] >= depth[head[v]]) {
                rise.push_back({place[head[u]], place[u]});
                u = parent[head[u]];
            } else {
                fall.push_back({place[head[v]], place[v]});
                v = parent[head[v]];
            }
        }
        if (depth[u] >= depth[v]) rise.push_back({place[v], place[u]});
        else fall.push_back({place[u], place[v]});
        for (auto& run : rise) {
            vector<int> nodes = pieces(run.first, run.second);
            for (int k = (int)nodes.size() - 1; k >= 0; k--) {
                const Step& s = up[nodes[k]];
                w = min(s.hi, max(s.lo, w + s.a));  // viz: rise
            }
        }
        for (int i = (int)fall.size() - 1; i >= 0; i--)
            for (int k : pieces(fall[i].first, fall[i].second)) {
                const Step& s = down[k];
                w = min(s.hi, max(s.lo, w + s.a));  // viz: fall
            }
        answers.push_back(w);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long C;
    cin >> n >> q >> C;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    vector<pair<int, int>> routes(n - 1);
    for (auto& r : routes) cin >> r.first >> r.second;
    vector<array<long long, 4>> ops(q);
    for (auto& op : ops) {
        cin >> op[0] >> op[1] >> op[2];
        op[3] = 0;
        if (op[0] == 1) cin >> op[3];
    }
    for (long long value : tankLevels(n, C, d, routes, ops)) cout << value << '\n';
    return 0;
}
