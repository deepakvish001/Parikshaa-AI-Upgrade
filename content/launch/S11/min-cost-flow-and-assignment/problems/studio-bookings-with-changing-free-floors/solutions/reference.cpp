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

// c[t - 1] floors are free on day t; request i wants days l[i]..r[i] for fee[i].
long long bestBookings(int d, int k, const vector<int>& c, const vector<int>& l, const vector<int>& r, const vector<int>& fee) {
    int s = d + 1, t = d + 2;
    Net net(d + 3);
    int before = 0;
    for (int day = 0; day <= d; day++) {
        int now = day < d ? c[day] : 0;
        int change = now - before;  // viz: day
        before = now;
        if (change > 0) net.add(s, day, change, 0);
        else if (change < 0) net.add(day, t, -change, 0);
        if (day < d) net.add(day, day + 1, 1000, 0);
    }
    for (int i = 0; i < k; i++) net.add(l[i] - 1, r[i], 1, -fee[i]);
    long long total = 0;
    while (true) {
        auto [units, cost] = net.augment(s, t);
        if (units == 0) return total;
        total -= units * cost;
    }
}

int main() {
    int d, k;
    cin >> d >> k;
    vector<int> c(d), l(k), r(k), fee(k);
    for (int& x : c) cin >> x;
    for (int i = 0; i < k; i++) cin >> l[i] >> r[i] >> fee[i];
    cout << bestBookings(d, k, c, l, r, fee) << '\n';
    return 0;
}
