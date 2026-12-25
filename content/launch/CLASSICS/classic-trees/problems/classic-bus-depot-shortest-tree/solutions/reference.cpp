#include <bits/stdc++.h>
using namespace std;

// edges holds pairs (u, v). Return the best stops in increasing order.
vector<int> bestDepots(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> near(n + 1);
    for (auto& e : edges) {
        near[e.first].push_back(e.second);
        near[e.second].push_back(e.first);
    }
    vector<int> degree(n + 1), layer;
    for (int v = 1; v <= n; v++) {
        degree[v] = near[v].size();
        if (degree[v] <= 1) layer.push_back(v);
    }
    int remain = n;
    while (remain > 2) {
        remain -= layer.size();
        vector<int> following;
        for (int v : layer) {
            for (int u : near[v]) {
                degree[u]--;  // viz: peel
                if (degree[u] == 1) following.push_back(u);
            }
        }
        layer = following;
    }
    sort(layer.begin(), layer.end());
    return layer;
}

int main() {
    int n;
    cin >> n;
    vector<pair<int, int>> edges(n - 1);
    for (auto& e : edges) cin >> e.first >> e.second;
    for (int x : bestDepots(n, edges)) cout << x << ' ';
    cout << '\n';
    return 0;
}
