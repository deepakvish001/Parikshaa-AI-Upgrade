#include <bits/stdc++.h>
using namespace std;

// paths holds (u, v). Return {count, smallest}, or {0, 0}.
pair<int, int> winningStalls(int n, const vector<pair<int, int>>& paths) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : paths) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    int total = 0, first = 0;
    vector<int> parent(n + 1), order(n), good(n + 1);
    for (int s = 1; s <= n; s++) {
        order[0] = s;
        parent[s] = 0;
        int size = 1;
        for (int k = 0; k < size; k++) {
            int v = order[k];
            good[v] = 0;
            for (int w : near[v])
                if (w != parent[v]) {
                    parent[w] = v;
                    order[size++] = w;
                }
        }
        for (int k = n - 1; k > 0; k--) good[parent[order[k]]] += good[order[k]] == 0;
        if (good[s]) {
            total++;
            if (!first) first = s;
        }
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
