#include <bits/stdc++.h>
using namespace std;

struct Net {
    struct Edge { int to, cap, back; };
    vector<vector<Edge>> graph;
    vector<int> level;
    vector<size_t> pointer;

    void link(int a, int b, int there, int rev) {
        graph[a].push_back({b, there, (int)graph[b].size()});
        graph[b].push_back({a, rev, (int)graph[a].size() - 1});
    }
    int push(int at, int limit) {
        if (at == 1) return limit;
        for (; pointer[at] < graph[at].size(); pointer[at]++) {
            Edge& e = graph[at][pointer[at]];
            if (e.cap > 0 && level[e.to] == level[at] - 1) {
                int got = push(e.to, min(limit, e.cap));
                if (got) {
                    e.cap -= got;
                    graph[e.to][e.back].cap += got;
                    return got;
                }
            }
        }
        level[at] = -1;
        return 0;
    }
    long long run() {
        long long flow = 0;
        while (true) {
            level.assign(graph.size(), -1);
            level[1] = 0;
            vector<int> order{1};
            for (size_t h = 0; h < order.size(); h++) {
                int at = order[h];
                for (auto& e : graph[at])
                    if (level[e.to] < 0 && graph[e.to][e.back].cap > 0) {
                        level[e.to] = level[at] + 1;
                        order.push_back(e.to);
                    }
            }
            if (level[0] < 0) return flow;
            pointer.assign(graph.size(), 0);
            while (int got = push(0, 1000000000)) flow += got;
        }
    }
};

long long minCost(int R, int C, int K, int T, int W, const vector<vector<int>>& cost) {
    Net net;
    net.graph.resize(2 + R * C * K);
    int shift = T - K;
    long long base = 0;
    for (int p = 0; p < R * C; p++) {
        bool black = (p / C + p % C) % 2 == 1;
        for (int x = 0; x <= K; x++) {
            int from = x == 0 ? 0 : 2 + p * K + x - 1;
            int to = x == K ? 1 : 2 + p * K + x;
            net.link(from, to, cost[p][black ? K - x : x], 0);
        }
        for (int t = 1; t < K; t++) net.link(2 + p * K + t, 2 + p * K + t - 1, 1000000000, 0);  // viz: patch
    }
    for (int p = 0; p < R * C; p++) {
        for (int side = 0; side < 2; side++) {
            if (side == 0 && p % C + 1 >= C) continue;
            if (side == 1 && p + C >= R * C) continue;
            int q = side == 0 ? p + 1 : p + C;
            int a = p, b = q;
            if ((p / C + p % C) % 2 == 1) swap(a, b);  // viz: pair
            for (int t = -2 * K; t <= 3 * K; t++) {
                int u = t <= 0 ? 0 : t > K ? 1 : 2 + a * K + t - 1;
                int v = t - shift <= 0 ? 0 : t - shift > K ? 1 : 2 + b * K + t - shift - 1;
                if (u == v) continue;
                if (u < 2 && v < 2) base += W;
                else net.link(u, v, W, W);
            }
        }
    }
    return base + net.run();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, K, T, W;
    cin >> R >> C >> K >> T >> W;
    vector<vector<int>> cost(R * C, vector<int>(K + 1));
    for (auto& row : cost)
        for (auto& v : row) cin >> v;
    cout << minCost(R, C, K, T, W, cost) << '\n';
    return 0;
}
