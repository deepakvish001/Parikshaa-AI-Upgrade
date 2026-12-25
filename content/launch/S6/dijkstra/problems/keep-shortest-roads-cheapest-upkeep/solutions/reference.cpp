#include <bits/stdc++.h>
using namespace std;

vector<long long> shortest(const vector<vector<pair<int, int>>>& graph, int source) {
    vector<long long> dist(graph.size(), -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    dist[source] = 0;
    heap.push({0, source});
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : graph[u]) {
            long long nd = d + w;
            if (dist[v] == -1 || nd < dist[v]) {
                dist[v] = nd;  // viz: relax
                heap.push({nd, v});
            }
        }
    }
    return dist;
}

// Each road is {u, v, length, upkeep}. Return the least total upkeep.
long long cheapestUpkeep(int n, const vector<array<int, 4>>& roads) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w, c] : roads) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    vector<long long> dist = shortest(graph, 1);
    vector<int> keep(n + 1, -1);
    for (auto [a, b, w, c] : roads) {
        for (auto [u, v] : {pair<int, int>{a, b}, pair<int, int>{b, a}}) {
            if (dist[u] + w == dist[v] && (keep[v] == -1 || c < keep[v])) {
                keep[v] = c;  // viz: keep
            }
        }
    }
    long long total = 0;
    for (int v = 2; v <= n; v++) total += keep[v];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << cheapestUpkeep(n, roads) << '\n';
    return 0;
}
