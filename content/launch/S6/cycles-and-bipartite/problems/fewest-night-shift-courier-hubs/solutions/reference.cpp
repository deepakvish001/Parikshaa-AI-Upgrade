#include <bits/stdc++.h>
using namespace std;

int fewestNightHubs(int n, const vector<pair<int, int>>& roads) {
    vector<vector<int>> adj(n + 1);
    for (auto& r : roads) {
        adj[r.first].push_back(r.second);
        adj[r.second].push_back(r.first);
    }
    vector<int> side(n + 1, -1);
    int total = 0;
    for (int start = 1; start <= n; start++) {
        if (side[start] != -1) continue;
        side[start] = 0;
        vector<int> group = {start};
        int ones = 0;
        for (size_t i = 0; i < group.size(); i++) {
            int u = group[i];
            for (int v : adj[u]) {
                if (side[v] == -1) {
                    side[v] = 1 - side[u];
                    ones += side[v];  // viz: paint
                    group.push_back(v);
                } else if (side[v] == side[u]) {
                    return -1;
                }
            }
        }
        total += min(ones, (int)group.size() - ones);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    cout << fewestNightHubs(n, roads) << '\n';
    return 0;
}
