#include <bits/stdc++.h>
using namespace std;

// Each road is {u, v, km}. Return the warehouse of towns 1..n (0 if none).
vector<int> servingWarehouse(int n, const vector<int>& warehouses, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : roads) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    vector<long long> dist(n + 1, -1);
    vector<int> owner(n + 1, 0);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    for (int s : warehouses) {
        dist[s] = 0, owner[s] = s;
        heap.push({0, s});
    }
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : graph[u]) {
            long long nd = d + w;
            if (dist[v] == -1 || nd < dist[v]) {
                dist[v] = nd, owner[v] = owner[u];  // viz: nearer
                heap.push({nd, v});
            } else if (nd == dist[v] && owner[u] < owner[v]) {
                owner[v] = owner[u];  // viz: tie
            }
        }
    }
    return vector<int>(owner.begin() + 1, owner.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> warehouses(k);
    for (int& s : warehouses) cin >> s;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    for (int x : servingWarehouse(n, warehouses, roads)) cout << x << ' ';
    cout << '\n';
    return 0;
}
