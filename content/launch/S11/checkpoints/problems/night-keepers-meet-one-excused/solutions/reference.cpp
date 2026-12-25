#include <bits/stdc++.h>
using namespace std;

struct Far {
    int d, a, b;
};

struct Zoo {
    vector<vector<int>> low, table[1];
    vector<int> at, deep;
    vector<vector<Far>> t;
    int dist(int i, int j) const {
        int a = at[i], b = at[j];
        if (a == b) return 0;
        if (a > b) swap(a, b);
        int h = __lg(b - a);
        return deep[i] + deep[j] - 2 * min(low[h][a + 1], low[h][b - (1 << h) + 1]) + 2;
    }
    Far join(Far x, Far y) const {
        if (x.d < 0) return y;
        if (y.d < 0) return x;
        Far best = x.d >= y.d ? x : y;
        for (int i : {x.a, x.b})
            for (int j : {y.a, y.b}) {
                int d = dist(i, j);
                if (d > best.d) best = {d, i, j};
            }
        return best;
    }
    Far block(int l, int r) const {
        if (l > r) return {-1, 0, 0};
        int h = __lg(r - l + 1);
        return join(t[h][l], t[h][r - (1 << h) + 1]);
    }
};
// edges: {u, v}; posts[0] is keeper 1's spot; queries: {l, r}. Return one time for each meeting.
vector<int> meetingTimes(int n, const vector<pair<int, int>>& edges, const vector<int>& posts, const vector<pair<int, int>>& queries) {
    vector<vector<int>> near(n + 1);
    for (auto& e : edges) {
        near[e.first].push_back(e.second);
        near[e.second].push_back(e.first);
    }
    Zoo z;
    vector<int> depth(n + 1, 0), tin(n + 1, 0), order;
    vector<pair<int, int>> stack = {{1, 0}};
    while (!stack.empty()) {
        auto [x, up] = stack.back();
        stack.pop_back();
        tin[x] = order.size();
        order.push_back(depth[x]);
        for (int y : near[x])
            if (y != up) {
                depth[y] = depth[x] + 1;
                stack.push_back({y, x});
            }
    }
    z.low.push_back(order);
    for (int k = 1; 2 * k <= n; k *= 2) {
        vector<int> row(z.low.back().size() - k);
        for (int i = 0; i < (int)row.size(); i++) row[i] = min(z.low.back()[i], z.low.back()[i + k]);
        z.low.push_back(row);
    }
    int m = posts.size();
    for (int s : posts) {
        z.at.push_back(tin[s]);
        z.deep.push_back(depth[s]);
    }
    z.t.push_back({});
    for (int i = 0; i < m; i++) z.t[0].push_back({0, i, i});
    for (int k = 1; 2 * k <= m; k *= 2) {
        vector<Far> row(m - 2 * k + 1);
        for (int i = 0; i < (int)row.size(); i++) row[i] = z.join(z.t.back()[i], z.t.back()[i + k]);
        z.t.push_back(row);
    }
    vector<int> out;
    for (auto& qr : queries) {
        int l = qr.first - 1, r = qr.second - 1, time = 0;
        if (l < r) {
            Far far = z.block(l, r);
            Far first = z.join(z.block(l, far.a - 1), z.block(far.a + 1, r));
            Far second = z.join(z.block(l, far.b - 1), z.block(far.b + 1, r));
            time = (min(first.d, second.d) + 1) / 2;
        }
        out.push_back(time);  // viz: meet
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> edges(n - 1), queries(q);
    for (auto& e : edges) cin >> e.first >> e.second;
    vector<int> posts(m);
    for (int& s : posts) cin >> s;
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int x : meetingTimes(n, edges, posts, queries)) cout << x << '\n';
    return 0;
}
