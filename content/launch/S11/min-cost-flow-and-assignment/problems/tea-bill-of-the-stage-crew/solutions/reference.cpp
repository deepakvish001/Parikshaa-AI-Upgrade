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

// d[i][j] is the travel cost of hand i to stage j, or -1.
long long cheapestCrew(int n, int m, const vector<int>& c, const vector<vector<int>>& d) {
    int s = n + m, t = s + 1;
    Net net(n + m + 2);
    for (int i = 0; i < n; i++) {
        net.add(s, i, 1, 0);
        for (int j = 0; j < m; j++)
            if (d[i][j] >= 0) net.add(i, n + j, 1, d[i][j]);
    }
    for (int j = 0; j < m; j++)
        for (int k = 1; k <= n; k++) net.add(n + j, t, 1, c[j] * (2 * k - 1));
    long long total = 0;
    for (int hand = 1; hand <= n; hand++) {
        auto [units, cost] = net.augment(s, t);
        if (units == 0) return -1;
        total += cost;  // viz: hand
    }
    return total;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> c(m);
    for (int& x : c) cin >> x;
    vector<vector<int>> d(n, vector<int>(m));
    for (auto& row : d)
        for (int& x : row) cin >> x;
    cout << cheapestCrew(n, m, c, d) << '\n';
    return 0;
}
