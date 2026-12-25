#include <bits/stdc++.h>
using namespace std;

const int BIG = 1000000000;

struct Net {
    struct Edge { int to, cap; };
    vector<Edge> e;
    vector<vector<int>> g;
    vector<int> level, nxt;
    Net(int size) : g(size) {}
    void link(int u, int v, int forward, int backward = 0) {
        g[u].push_back(e.size());
        e.push_back({v, forward});
        g[v].push_back(e.size());
        e.push_back({u, backward});
    }
    int flow() {
        int total = 0;
        while (true) {
            level.assign(g.size(), -1);
            level[0] = 0;
            vector<int> queue{0};
            for (size_t h = 0; h < queue.size(); h++)
                for (int id : g[queue[h]])
                    if (e[id].cap && level[e[id].to] < 0) {
                        level[e[id].to] = level[queue[h]] + 1;
                        queue.push_back(e[id].to);
                    }
            if (level[1] < 0) return total;
            nxt.assign(g.size(), 0);
            vector<int> path;
            int u = 0;
            while (true) {
                if (u == 1) {
                    int push = BIG;
                    for (int id : path) push = min(push, e[id].cap);
                    for (int id : path) {
                        e[id].cap -= push;
                        e[id ^ 1].cap += push;
                    }
                    total += push;  // viz: push
                    if (total >= BIG) return -1;
                    path.clear();
                    u = 0;
                    continue;
                }
                int& i = nxt[u];
                while (i < (int)g[u].size() && !(e[g[u][i]].cap && level[e[g[u][i]].to] == level[u] + 1)) i++;
                if (i < (int)g[u].size()) {
                    path.push_back(g[u][i]);
                    u = e[g[u][i]].to;
                } else if (u == 0) {
                    break;
                } else {
                    level[u] = -1;
                    u = e[path.back() ^ 1].to;
                    path.pop_back();
                    nxt[u]++;
                }
            }
        }
    }
};

// cost[i][t-1] is the cost of level t for cell i (0-based). Cells in corridors and limits are 1-based.
// corridors: {a, b, w}. limits: {a, b, d}, meaning level a - level b <= d. Return the smallest cost, or -1.
long long quietestPlan(int n, int k, const vector<vector<int>>& cost, const vector<array<int, 3>>& corridors,
                       const vector<array<int, 3>>& limits) {
    Net net(2 + n * (k - 1));
    auto node = [&](int cell, int t) {
        if (t <= 1) return 0;
        if (t > k) return 1;
        return 2 + cell * (k - 1) + t - 2;
    };
    for (int i = 0; i < n; i++) {
        for (int t = 1; t <= k; t++) net.link(node(i, t), node(i, t + 1), cost[i][t - 1]);
        for (int t = 2; t < k; t++) net.link(node(i, t + 1), node(i, t), BIG);
    }
    for (auto& [a, b, w] : corridors)
        for (int t = 2; t <= k; t++) net.link(node(a - 1, t), node(b - 1, t), w, w);
    for (auto& [a, b, d] : limits)
        for (int t = 1; t <= k; t++) {
            int u = node(a - 1, t), v = node(b - 1, t - d);
            if (v != 0) net.link(u, v, BIG);
        }
    return net.flow();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m, r;
    cin >> n >> k >> m >> r;
    vector<vector<int>> cost(n, vector<int>(k));
    for (auto& row : cost)
        for (int& x : row) cin >> x;
    vector<array<int, 3>> corridors(m), limits(r);
    for (auto& c : corridors) cin >> c[0] >> c[1] >> c[2];
    for (auto& c : limits) cin >> c[0] >> c[1] >> c[2];
    cout << quietestPlan(n, k, cost, corridors, limits) << '\n';
    return 0;
}
