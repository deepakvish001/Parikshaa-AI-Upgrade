#include <bits/stdc++.h>
using namespace std;

int gridReady(int n, const vector<int>& t, const vector<pair<int, int>>& rules) {
    vector<vector<int>> adj(n);
    vector<int> waits(n, 0), start(n, 0), queue;
    for (auto [u, v] : rules) {
        adj[u - 1].push_back(v - 1);
        waits[v - 1]++;
    }
    for (int i = 0; i < n; i++)
        if (waits[i] == 0) queue.push_back(i);
    int last = 0;
    for (size_t h = 0; h < queue.size(); h++) {
        int u = queue[h];
        int done = start[u] + t[u];  // viz: finish
        last = std::max(last, done);
        for (int v : adj[u]) {
            start[v] = std::max(start[v], done);
            if (--waits[v] == 0) queue.push_back(v);
        }
    }
    return (int)queue.size() == n ? last : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    vector<pair<int, int>> rules(m);
    for (auto& e : rules) cin >> e.first >> e.second;
    cout << gridReady(n, t, rules) << '\n';
    return 0;
}
