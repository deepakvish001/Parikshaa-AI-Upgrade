#include <bits/stdc++.h>
using namespace std;

// paths holds {u, v, p}. Return the highest chance from s to t, from 0 to 1.
double bestChance(int n, const vector<array<int, 3>>& paths, int s, int t) {
    vector<vector<pair<int, double>>> near(n + 1);
    for (auto& [u, v, p] : paths) {
        near[u].push_back({v, p / 100.0});
        near[v].push_back({u, p / 100.0});
    }
    vector<double> best(n + 1, 0.0);
    best[s] = 1.0;
    priority_queue<pair<double, int>> heap;
    heap.push({1.0, s});
    while (!heap.empty()) {
        auto [chance, u] = heap.top();
        heap.pop();
        if (chance < best[u]) continue;
        if (u == t) {
            return chance;  // viz: done
        }
        for (auto [v, q] : near[u]) {
            double c = chance * q;
            if (c > best[v]) {
                best[v] = c;  // viz: better
                heap.push({c, v});
            }
        }
    }
    return 0.0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, t;
    cin >> n >> m >> s >> t;
    vector<array<int, 3>> paths(m);
    for (auto& [u, v, p] : paths) cin >> u >> v >> p;
    printf("%.9f\n", bestChance(n, paths, s, t));
    return 0;
}
