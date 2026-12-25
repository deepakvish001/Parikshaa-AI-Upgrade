#include <bits/stdc++.h>
using namespace std;

// Each road is {u, v, t}. Return the number of fastest routes from 1 to n, mod 1000000007.
int countRoutes(int n, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto& [u, v, t] : roads) {
        near[u].push_back({v, t});
        near[v].push_back({u, t});
    }
    vector<long long> best(n + 1, LLONG_MAX);
    vector<int> ways(n + 1, 0);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    best[1] = 0;
    ways[1] = 1;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [d, u] = heap.top();  // viz: take
        heap.pop();
        if (d > best[u]) continue;
        for (auto [v, t] : near[u]) {
            long long total = d + t;
            if (total < best[v]) {
                best[v] = total;
                ways[v] = ways[u];
                heap.push({total, v});
            } else if (total == best[v]) {
                ways[v] = (ways[v] + ways[u]) % 1000000007;
            }
        }
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& [u, v, t] : roads) cin >> u >> v >> t;
    cout << countRoutes(n, roads) << '\n';
    return 0;
}
