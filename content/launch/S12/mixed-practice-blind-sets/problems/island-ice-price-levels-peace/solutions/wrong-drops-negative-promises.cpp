#include <bits/stdc++.h>
using namespace std;

const long long BIG = 1000000000000LL;

struct Edge { int to; long long cap; };

struct Network {
    vector<Edge> edges;
    vector<vector<int>> at;
    vector<int> level, pointer;
    Network(int nodes) : at(nodes) {}
    void join(int a, int b, long long forward, long long backward) {
        at[a].push_back(edges.size());
        edges.push_back({b, forward});
        at[b].push_back(edges.size());
        edges.push_back({a, backward});
    }
    bool layers() {
        level.assign(at.size(), -1);
        level[0] = 0;
        vector<int> order = {0};
        for (size_t head = 0; head < order.size(); head++)
            for (int e : at[order[head]])
                if (edges[e].cap && level[edges[e].to] < 0) {
                    level[edges[e].to] = level[order[head]] + 1;
                    order.push_back(edges[e].to);
                }
        return level[1] >= 0;
    }
    long long push(int a, long long limit) {
        if (a == 1) return limit;
        for (int& p = pointer[a]; p < (int)at[a].size(); p++) {
            int e = at[a][p], b = edges[e].to;
            if (edges[e].cap && level[b] == level[a] + 1) {
                long long got = push(b, std::min(limit, edges[e].cap));
                if (got) {
                    edges[e].cap -= got;
                    edges[e ^ 1].cap += got;
                    return got;
                }
            }
        }
        return 0;
    }
};

// cost[i][j] is island i at level j + 1; each rule is {t, u, v, w}. Return the total or -1.
long long leastTrouble(int n, int K, const vector<vector<int>>& cost, const vector<array<int, 4>>& rules) {
    Network net(n * (K - 1) + 2);
    auto node = [&](int i, int k) { return k == 1 ? 0 : k > K ? 1 : 2 + i * (K - 1) + k - 2; };
    for (int i = 0; i < n; i++)
        for (int k = 1; k <= K; k++) net.join(node(i, k), node(i, k + 1), cost[i][k - 1], BIG);
    for (auto [t, u, v, w] : rules) {
        if (t == 1)
            for (int k = 2; k <= K; k++) net.join(node(u - 1, k), node(v - 1, k), w, 0);
        else if (w >= 0)
            for (int k = std::max(1, w + 2); k <= K; k++) net.join(node(u - 1, k), node(v - 1, k - w), BIG, 0);
    }
    long long flow = 0;
    while (flow < BIG && net.layers()) {
        net.pointer.assign(net.at.size(), 0);  // viz: phase
        while (flow < BIG) {
            long long got = net.push(0, BIG);
            if (!got) break;
            flow += got;  // viz: push
        }
    }
    return flow >= BIG ? -1 : flow;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K, m;
    cin >> n >> K >> m;
    vector<vector<int>> cost(n, vector<int>(K));
    for (auto& row : cost)
        for (int& x : row) cin >> x;
    vector<array<int, 4>> rules(m);
    for (auto& rule : rules)
        for (int& x : rule) cin >> x;
    cout << leastTrouble(n, K, cost, rules) << '\n';
    return 0;
}
