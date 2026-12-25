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

// Each lane is {u, v, minutes}, one way from u to v. limit is T.
int ordersInTime(int n, const vector<array<int, 3>>& lanes, const vector<int>& orders, int limit) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : lanes) graph[u].push_back({v, w});
    vector<long long> dist = shortest(graph, 1);
    int total = 0;
    for (int p : orders)
        if (dist[p] >= 0 && dist[p] <= limit) total++;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, limit;
    cin >> n >> m >> k >> limit;
    vector<array<int, 3>> lanes(m);
    for (auto& r : lanes) cin >> r[0] >> r[1] >> r[2];
    vector<int> orders(k);
    for (int& p : orders) cin >> p;
    cout << ordersInTime(n, lanes, orders, limit) << '\n';
    return 0;
}
