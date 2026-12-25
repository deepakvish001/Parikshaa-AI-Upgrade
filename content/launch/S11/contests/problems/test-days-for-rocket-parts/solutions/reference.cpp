#include <bits/stdc++.h>
using namespace std;

struct Net {
    struct Edge { int to; long long cap; };
    vector<Edge> edges;
    vector<vector<int>> out;
    Net(int size) : out(size) {}
    void add(int u, int v, long long forward, long long backward) {
        if (u == v) return;
        out[u].push_back(edges.size());
        edges.push_back({v, forward});
        out[v].push_back(edges.size());
        edges.push_back({u, backward});
    }
    long long run(long long huge) {
        int size = out.size();
        long long total = 0;
        while (total < huge) {
            vector<int> level(size, -1), queue = {0}, used(size, 0), path;
            level[0] = 0;
            for (size_t h = 0; h < queue.size(); h++) {
                int u = queue[h];
                for (int e : out[u])
                    if (edges[e].cap && level[edges[e].to] < 0) {
                        level[edges[e].to] = level[u] + 1;
                        queue.push_back(edges[e].to);
                    }
            }
            if (level[1] < 0) break;
            int u = 0;
            while (total < huge) {
                if (u == 1) {
                    long long push = huge;
                    for (int e : path) push = min(push, edges[e].cap);
                    total += push;
                    int first = -1;
                    for (size_t k = 0; k < path.size(); k++) {
                        edges[path[k]].cap -= push;
                        edges[path[k] ^ 1].cap += push;
                        if (first < 0 && !edges[path[k]].cap) first = k;
                    }
                    u = edges[path[first] ^ 1].to;
                    path.resize(first);
                    continue;
                }
                while (used[u] < (int)out[u].size()) {
                    int e = out[u][used[u]];
                    if (edges[e].cap && level[edges[e].to] == level[u] + 1) break;
                    used[u]++;
                }
                if (used[u] < (int)out[u].size()) {
                    path.push_back(out[u][used[u]]);
                    u = edges[path.back()].to;
                } else {
                    level[u] = -1;
                    if (path.empty()) break;
                    u = edges[path.back() ^ 1].to;
                    path.pop_back();
                    used[u]++;
                }
            }
        }
        return total;
    }
};

long long cheapestPlan(int n, int days, const vector<vector<int>>& cost, const vector<array<int, 3>>& rules, const vector<array<int, 3>>& shares) {
    const long long huge = 1LL << 50;
    Net net(2 + n * (days - 1));
    auto node = [&](int i, int d) { return d == 1 ? 0 : d == days + 1 ? 1 : 2 + i * (days - 1) + d - 2; };
    for (int i = 0; i < n; i++)
        for (int d = 1; d <= days; d++)
            net.add(node(i, d), node(i, d + 1), cost[i][d - 1], huge);  // viz: chain
    for (auto [x, y, g] : rules)
        for (int d = 1; d <= days; d++) {
            int target = d + g <= days ? node(y - 1, d + g) : 1;
            net.add(node(x - 1, d), target, huge, 0);
        }
    for (auto [u, v, w] : shares)
        for (int d = 2; d <= days; d++) net.add(node(u - 1, d), node(v - 1, d), w, w);
    long long total = net.run(huge);
    return total < huge ? total : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, days, a, s;
    cin >> n >> days >> a >> s;
    vector<vector<int>> cost(n, vector<int>(days));
    for (auto& row : cost)
        for (int& x : row) cin >> x;
    vector<array<int, 3>> rules(a), shares(s);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2];
    for (auto& r : shares) cin >> r[0] >> r[1] >> r[2];
    cout << cheapestPlan(n, days, cost, rules, shares) << '\n';
    return 0;
}
