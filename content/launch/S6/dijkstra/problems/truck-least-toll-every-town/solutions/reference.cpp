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

// Each road is {u, v, toll}. Return the least toll for towns 1..n.
vector<long long> leastTolls(int n, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : roads) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    vector<long long> dist = shortest(graph, 1);
    return vector<long long>(dist.begin() + 1, dist.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    for (long long x : leastTolls(n, roads)) cout << x << ' ';
    cout << '\n';
    return 0;
}
