#include <bits/stdc++.h>
using namespace std;

// parent[v] for v = 2..n. Return one count for every query {x, y}.
vector<int> districtRopeways(int n, const vector<int>& parent, const vector<pair<int, int>>& ropeways, const vector<pair<int, int>>& queries) {
    vector<vector<int>> children(n + 1), points(n + 1);
    for (int v = 2; v <= n; v++) children[parent[v]].push_back(v);
    vector<int> tin(n + 1, 0), sz(n + 1, 1), order, st = {1};
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        order.push_back(u);
        tin[u] = order.size();
        for (int c : children[u]) st.push_back(c);
    }
    for (int i = n - 1; i > 0; i--) sz[parent[order[i]]] += sz[order[i]];
    for (auto [a, b] : ropeways) {
        points[tin[a]].push_back(tin[b]);
        points[tin[b]].push_back(tin[a]);
    }
    struct Event { int query, sign, lo, hi; };
    vector<vector<Event>> events(n + 1);
    for (int j = 0; j < (int)queries.size(); j++) {
        auto [x, y] = queries[j];
        int xl = tin[x], xr = tin[x] + sz[x] - 1;
        int yl = tin[y], yr = tin[y] + sz[y] - 1;
        vector<pair<int, int>> first = {{xl, xr}};
        int lo = yl, hi = yr;
        if (xl <= yl && yr <= xr) {
            first = {{xl, yl - 1}, {yr + 1, xr}};
        } else if (yl <= xl && xr <= yr) {
            first = {{yl, xl - 1}, {xr + 1, yr}};
            lo = xl;
            hi = xr;
        }
        for (auto [from, to] : first) {
            if (from <= to) {
                events[to].push_back({j, 1, lo, hi});
                events[from - 1].push_back({j, -1, lo, hi});
            }
        }
    }
    vector<int> tree(n + 1, 0), answer(queries.size(), 0);
    auto below = [&](int i) {
        int total = 0;
        for (; i > 0; i &= i - 1) total += tree[i];
        return total;
    };
    for (int row = 0; row <= n; row++) {
        for (int other : points[row])
            for (int i = other; i <= n; i += i & -i) tree[i]++;
        for (const Event& e : events[row]) {
            answer[e.query] += e.sign * (below(e.hi) - below(e.lo - 1));  // viz: corner
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> parent(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    vector<pair<int, int>> ropeways(m), queries(q);
    for (auto& r : ropeways) cin >> r.first >> r.second;
    for (auto& r : queries) cin >> r.first >> r.second;
    for (int x : districtRopeways(n, parent, ropeways, queries)) cout << x << '\n';
    return 0;
}
