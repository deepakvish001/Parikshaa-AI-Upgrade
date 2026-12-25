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

// Actor i needs a[i] dresses, dress j needs b[j] actors; w[i][j] is a time.
long long cheapestTrials(int n, int m, const vector<int>& a, const vector<int>& b, const vector<vector<int>>& w) {
    for (int x : a)
        if (x > m) return -1;
    for (int x : b)
        if (x > n) return -1;
    const int bonus = 1000000;
    int s = n + m, t = s + 1;
    Net net(n + m + 2);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        net.add(s, i, a[i], -bonus);
        net.add(s, i, m - a[i], 0);
        total += (long long)bonus * a[i];
        for (int j = 0; j < m; j++) net.add(i, n + j, 1, w[i][j]);
    }
    for (int j = 0; j < m; j++) {
        net.add(n + j, t, b[j], -bonus);
        net.add(n + j, t, n - b[j], 0);
        total += (long long)bonus * b[j];
    }
    while (true) {
        auto [units, cost] = net.augment(s, t, 0);
        if (units == 0) return total;
        total += units * cost;  // viz: path
    }
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    vector<vector<int>> w(n, vector<int>(m));
    for (auto& row : w)
        for (int& x : row) cin >> x;
    cout << cheapestTrials(n, m, a, b, w) << '\n';
    return 0;
}
