#include <bits/stdc++.h>
using namespace std;

// Return {counts for each second, number of rooms left dark}.
pair<vector<int>, int> lampsPerSecond(int n, const vector<pair<int, int>>& passages, const vector<int>& chosen) {
    vector<vector<int>> adj(n + 1);
    for (auto [a, b] : passages) {
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<bool> lit(n + 1, false);
    for (int room : chosen) lit[room] = true;
    vector<int> wave = chosen, counts;
    int dark = n;
    while (!wave.empty()) {
        counts.push_back(wave.size());  // viz: second
        dark -= wave.size();
        vector<int> fresh;
        for (int u : wave) {
            for (int v : adj[u]) {
                if (!lit[v]) {
                    lit[v] = true;
                    fresh.push_back(v);
                }
            }
        }
        wave = fresh;
    }
    return {counts, dark};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> chosen(k);
    for (int& x : chosen) cin >> x;
    vector<pair<int, int>> passages(m);
    for (auto& p : passages) cin >> p.first >> p.second;
    auto [counts, dark] = lampsPerSecond(n, passages, chosen);
    for (size_t i = 0; i < counts.size(); i++) cout << (i ? " " : "") << counts[i];
    cout << '\n' << dark << '\n';
    return 0;
}
