#include <bits/stdc++.h>
using namespace std;

// water flows from a to b in each pair. Return the fewest coins, or -1.
int fewestCoins(int n, const vector<pair<int, int>>& channels) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto [a, b] : channels) {
        adj[a].push_back({b, 0});
        adj[b].push_back({a, 1});
    }
    vector<int> d(n + 1, -1);
    d[1] = 0;
    deque<int> line = {1};
    while (!line.empty()) {
        int u = line.front();
        line.pop_front();
        for (auto [v, w] : adj[u]) {
            if (d[v] < 0 || d[u] + w < d[v]) {
                d[v] = d[u] + w;  // viz: relax
                if (w) line.push_back(v);
                else line.push_front(v);
            }
        }
    }
    return d[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> channels(m);
    for (auto& c : channels) cin >> c.first >> c.second;
    cout << fewestCoins(n, channels) << '\n';
    return 0;
}
