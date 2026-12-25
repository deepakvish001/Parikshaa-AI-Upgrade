#include <bits/stdc++.h>
using namespace std;

// edges: {u, v, w}. Return the kids of the circle in order, the leader first.
vector<int> circleWithLeader(int n, int k, const vector<array<int, 3>>& edges) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto [u, v, w] : edges) {
        near[u].push_back({v, w});
        near[v].push_back({u, w});
    }
    vector<int> depth(n + 1, -1), parent(n + 1, 0), total(n + 1, 0), pos(n + 1, 0);
    for (int root = 1; root <= n; root++) {
        if (depth[root] >= 0) continue;
        depth[root] = 0;
        vector<int> path = {root};
        while (!path.empty()) {
            int v = path.back();
            if (pos[v] < (int)near[v].size()) {
                auto [u, w] = near[v][pos[v]++];
                if (depth[u] < 0) {
                    depth[u] = depth[v] + 1;
                    parent[u] = v;
                    total[u] = (total[v] + w) % k;  // viz: walk
                    path.push_back(u);
                }
            } else {
                path.pop_back();
            }
        }
    }
    vector<int> who(k, 0), mark(k, 0);
    for (int v = 1; v <= n; v++) {
        for (auto [u, w] : near[v]) {
            if (depth[u] > depth[v]) continue;
            int r = total[u];
            if (mark[r] == v) {
                int a = who[r], b = u;
                if (depth[a] < depth[b]) swap(a, b);
                vector<int> circle = {v};
                for (; a != b; a = parent[a]) circle.push_back(a);
                circle.push_back(b);
                return circle;
            }
            for (int& x : mark) x = 0;
            mark[r] = v;
            who[r] = u;
        }
    }
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> edges(m);
    for (auto& [u, v, w] : edges) cin >> u >> v >> w;
    vector<int> circle = circleWithLeader(n, k, edges);
    cout << circle.size() << '\n';
    for (int x : circle) cout << x << ' ';
    cout << '\n';
    return 0;
}
