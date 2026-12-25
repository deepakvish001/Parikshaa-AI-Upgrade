#include <bits/stdc++.h>
using namespace std;

// routes holds the pairs {a, b}. Return the smallest distance, or -1.
int closestCounters(int n, const vector<pair<int, int>>& routes, const vector<int>& counters) {
    vector<vector<int>> adj(n + 1);
    for (auto [a, b] : routes) {
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<int> d(n + 1, -1), owner(n + 1, 0);
    for (int s : counters) {
        d[s] = 0;
        owner[s] = s;
    }
    vector<int> order = counters;
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        for (int v : adj[u]) {
            if (d[v] < 0) {
                d[v] = d[u] + 1;
                owner[v] = owner[u];  // viz: claim
                order.push_back(v);
            }
        }
    }
    int best = -1;
    for (auto [a, b] : routes) {
        if (owner[a] && owner[b] && owner[a] != owner[b]) {
            int total = d[a] + d[b] + 1;
            if (best < 0 || total < best) {
                best = total;  // viz: meet
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> counters(k);
    for (int& x : counters) cin >> x;
    vector<pair<int, int>> routes(m);
    for (auto& r : routes) cin >> r.first >> r.second;
    cout << closestCounters(n, routes, counters) << '\n';
    return 0;
}
