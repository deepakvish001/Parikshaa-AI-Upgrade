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

// Passage i points from u[i] to v[i]; turning it costs w[i].
long long cheapestFlips(int n, int m, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    vector<int> diff(n + 1, 0);
    for (int i = 0; i < m; i++) {
        diff[u[i]]++;
        diff[v[i]]--;  // viz: count
    }
    for (int x : diff)
        if (x % 2) return -1;
    int s = 0, t = n + 1;
    Net net(n + 2);
    for (int i = 0; i < m; i++) net.add(u[i], v[i], 1, w[i]);
    for (int x = 1; x <= n; x++) {
        if (diff[x] > 0) net.add(s, x, diff[x] / 2, 0);
        else if (diff[x] < 0) net.add(x, t, -diff[x] / 2, 0);
    }
    long long total = 0;
    while (true) {
        auto [units, cost] = net.augment(s, t);
        if (units == 0) return total;
        total += units * cost;
    }
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), w(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i];
    cout << cheapestFlips(n, m, u, v, w) << '\n';
    return 0;
}
