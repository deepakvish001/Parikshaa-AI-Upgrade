#include <bits/stdc++.h>
using namespace std;

// paths holds (u, v). Return {count, smallest}, or {0, 0}.
pair<int, int> winningStalls(int n, const vector<pair<int, int>>& paths) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : paths) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (int k = 0; k < (int)order.size(); k++) {
        int v = order[k];
        for (int w : near[v])
            if (w != parent[v]) {
                parent[w] = v;
                order.push_back(w);
            }
    }
    vector<int> good(n + 1, 0);
    for (int k = n - 1; k > 0; k--) {
        int v = order[k];
        good[parent[v]] += good[v] == 0;  // viz: up
    }
    vector<int> below = good;
    for (int k = 1; k < n; k++) {
        int v = order[k], p = parent[v];
        int others = good[p] - (below[v] == 0);
        good[v] += others == 0;  // viz: down
    }
    int total = 0, first = 0;
    for (int s = 1; s <= n; s++)
        if (good[s]) {
            total++;
            if (!first) first = s;
        }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> paths(n - 1);
    for (auto& [u, v] : paths) cin >> u >> v;
    auto [total, first] = winningStalls(n, paths);
    cout << total << ' ' << first << '\n';
    return 0;
}
