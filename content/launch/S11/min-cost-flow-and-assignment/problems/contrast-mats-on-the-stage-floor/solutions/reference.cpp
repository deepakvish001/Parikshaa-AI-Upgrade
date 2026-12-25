#include <bits/stdc++.h>
using namespace std;

struct Net {
    struct E { int to, cap, cost, rev; };
    vector<vector<E>> g;
    Net(int n) : g(n) {}
    void add(int u, int v, int cap, int cost) {
        g[u].push_back({v, cap, cost, (int)g[v].size()});
        g[v].push_back({u, 0, -cost, (int)g[u].size() - 1});
    }
    pair<int, long long> augment(int s, int t, long long limit = (long long)1e18) {
        int n = g.size();
        vector<long long> dist(n, (long long)1e18);
        vector<int> from(n, -1), at(n, -1), waiting(n, 0);
        deque<int> q{s};
        dist[s] = 0;
        while (!q.empty()) {
            int u = q.front();
            q.pop_front();
            waiting[u] = 0;
            for (int i = 0; i < (int)g[u].size(); i++) {
                const E& e = g[u][i];
                if (e.cap > 0 && dist[u] + e.cost < dist[e.to]) {
                    dist[e.to] = dist[u] + e.cost;
                    from[e.to] = u;
                    at[e.to] = i;
                    if (!waiting[e.to]) { waiting[e.to] = 1; q.push_back(e.to); }
                }
            }
        }
        if (dist[t] >= limit) return {0, 0};
        int push = 1000000000;
        for (int v = t; v != s; v = from[v]) push = std::min(push, g[from[v]][at[v]].cap);
        for (int v = t; v != s; v = from[v]) {
            E& e = g[from[v]][at[v]];
            e.cap -= push;
            g[v][e.rev].cap += push;
        }
        return {push, dist[t]};
    }
};

// g[i][j] is the brightness of tile (i, j).
long long bestMats(int r, int c, int k, const vector<vector<int>>& g) {
    int s = r * c, t = s + 1;
    Net net(r * c + 2);
    const int dx[] = {-1, 1, 0, 0}, dy[] = {0, 0, -1, 1};
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) {
            int here = i * c + j;
            if ((i + j) % 2) { net.add(here, t, 1, 0); continue; }
            net.add(s, here, 1, 0);
            for (int d = 0; d < 4; d++) {
                int x = i + dx[d], y = j + dy[d];
                if (x >= 0 && x < r && y >= 0 && y < c) net.add(here, x * c + y, 1, -abs(g[i][j] - g[x][y]));
            }
        }
    long long total = 0;
    for (int mat = 1; mat <= k; mat++) {
        auto [units, cost] = net.augment(s, t);
        if (units == 0) return -1;
        total -= cost;  // viz: mat
    }
    return total;
}

int main() {
    int r, c, k;
    cin >> r >> c >> k;
    vector<vector<int>> g(r, vector<int>(c));
    for (auto& row : g)
        for (int& x : row) cin >> x;
    cout << bestMats(r, c, k, g) << '\n';
    return 0;
}
