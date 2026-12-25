#include <bits/stdc++.h>
using namespace std;

int countSuggestions(int n, const vector<pair<int, int>>& edges, int s) {
    vector<vector<int>> adj(n + 1);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> mark(n + 1, -1);
    mark[s] = 0;
    for (int y : adj[s]) mark[y] = 1;
    int total = 0;
    for (int y : adj[s]) {
        for (int x : adj[y]) {
            if (mark[x] < 0) {
                mark[x] = 2;
                total++;  // viz: found
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << countSuggestions(n, edges, s) << '\n';
    return 0;
}
