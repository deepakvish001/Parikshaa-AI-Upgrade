#include <bits/stdc++.h>
using namespace std;

// routes holds the pairs {a, b}. Return the earliest good hour on island n, or -1.
int earliestHour(int n, const vector<pair<int, int>>& routes, int k) {
    vector<vector<int>> adj(n + 1);
    for (auto [a, b] : routes) {
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<int> d((n + 1) * k, -1), order = {k};
    d[k] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int state = order[head], u = state / k, nr = (state % k + 1) % k;
        for (int v : adj[u]) {
            int nxt = v * k + nr;
            bool seen = false;
            for (int r = 0; r < k; r++) seen = seen || d[v * k + r] >= 0;
            if (!seen) {
                d[nxt] = d[state] + 1;  // viz: hop
                order.push_back(nxt);
            }
        }
    }
    return d[n * k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> routes(m);
    for (auto& r : routes) cin >> r.first >> r.second;
    cout << earliestHour(n, routes, k) << '\n';
    return 0;
}
