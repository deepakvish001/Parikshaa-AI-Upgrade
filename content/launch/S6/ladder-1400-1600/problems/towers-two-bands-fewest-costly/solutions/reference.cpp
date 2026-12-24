#include <bits/stdc++.h>
using namespace std;

int costlyTowers(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : edges) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> band(n + 1, -1);
    int total = 0;
    for (int s = 1; s <= n; s++) {
        if (band[s] >= 0) continue;
        band[s] = 0;
        vector<int> group = {s};
        int cnt[2] = {1, 0};
        for (size_t i = 0; i < group.size(); i++) {
            int a = group[i];
            for (int b : near[a]) {
                if (band[b] < 0) {
                    band[b] = 1 - band[a];  // viz: paint
                    cnt[band[b]]++;
                    group.push_back(b);
                } else if (band[b] == band[a]) {
                    return -1;
                }
            }
        }
        total += min(cnt[0], cnt[1]);  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    cout << costlyTowers(n, edges) << '\n';
    return 0;
}
