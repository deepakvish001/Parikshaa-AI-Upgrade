#include <bits/stdc++.h>
using namespace std;

int shortestRound(int n, const vector<pair<int, int>>& roads) {
    vector<vector<int>> adj(n + 1);
    for (auto& r : roads) {
        adj[r.first].push_back(r.second);
        adj[r.second].push_back(r.first);
    }
    vector<int> dist(n + 1, -1), first(n + 1, 0), order = {1};
    dist[1] = 0;
    for (size_t i = 0; i < order.size(); i++) {
        int u = order[i];
        for (int v : adj[u]) {
            if (dist[v] < 0) {
                dist[v] = dist[u] + 1;
                first[v] = u == 1 ? v : first[u];  // viz: label
                order.push_back(v);
            }
        }
    }
    int best = -1;
    for (auto& r : roads) {
        int u = r.first, v = r.second;
        if (u != 1 && v != 1 && first[u] && first[v] && first[u] != first[v]) {
            int length = dist[u] + dist[v] + 1;
            if (best < 0 || length < best) best = length;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    cout << shortestRound(n, roads) << '\n';
    return 0;
}
