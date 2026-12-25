#include <bits/stdc++.h>
using namespace std;

struct Net {
    struct Edge {
        int to;
        long long room;
    };
    vector<Edge> edges;
    vector<vector<int>> head;
    vector<int> level, nxt;
    int sink;
    Net(int size) : head(size), level(size), nxt(size), sink(size - 1) {}
    void edge(int u, int v, long long forward, long long backward = 0) {
        head[u].push_back(edges.size());
        edges.push_back({v, forward});
        head[v].push_back(edges.size());
        edges.push_back({u, backward});
    }
    long long send(int u, long long limit) {
        if (u == sink) return limit;
        for (; nxt[u] < (int)head[u].size(); nxt[u]++) {
            int e = head[u][nxt[u]], v = edges[e].to;
            if (!edges[e].room || level[v] != level[u] + 1) continue;
            long long got = send(v, std::min(limit, edges[e].room));
            if (got) {
                edges[e].room -= got;
                edges[e ^ 1].room += got;
                return got;
            }
        }
        level[u] = -1;
        return 0;
    }
    long long flow(int source) {
        long long total = 0;
        while (true) {
            std::fill(level.begin(), level.end(), -1);
            level[source] = 0;
            vector<int> line = {source};
            for (size_t i = 0; i < line.size(); i++)
                for (int e : head[line[i]])
                    if (edges[e].room && level[edges[e].to] < 0) {
                        level[edges[e].to] = level[line[i]] + 1;
                        line.push_back(edges[e].to);
                    }
            if (level[sink] < 0) return total;
            std::fill(nxt.begin(), nxt.end(), 0);
            while (long long got = send(source, LLONG_MAX)) total += got;
        }
    }
};
// cost[i][x] for places 0..n-1, pairs holds {a, b, w, d} with places from 1. Return the smallest total.
long long cheapestHeights(int n, int k, const vector<vector<int>>& cost, const vector<array<int, 4>>& pairs) {
    const long long far = 1000000000000LL;
    int steps = k - 1, source = n * steps;
    Net net(source + 2);
    for (int i = 0; i < n; i++) {
        int base = i * steps;
        net.edge(source, base, cost[i][0]);  // viz: chain
        for (int x = 1; x < steps; x++) net.edge(base + x - 1, base + x, cost[i][x], far);
        net.edge(base + steps - 1, source + 1, cost[i][steps]);
    }
    for (auto [a, b, w, d] : pairs) {
        int u = (a - 1) * steps, v = (b - 1) * steps;
        for (int x = 0; x < steps; x++) {
            net.edge(u + x, v + x, w, w);  // viz: link
            if (x >= d) {
                net.edge(u + x, v + x - d, far);
                net.edge(v + x, u + x - d, far);
            }
        }
    }
    return net.flow(source);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<vector<int>> cost(n, vector<int>(k));
    for (auto& row : cost)
        for (int& c : row) cin >> c;
    vector<array<int, 4>> pairs(m);
    for (auto& p : pairs) cin >> p[0] >> p[1] >> p[2] >> p[3];
    cout << cheapestHeights(n, k, cost, pairs) << '\n';
    return 0;
}
