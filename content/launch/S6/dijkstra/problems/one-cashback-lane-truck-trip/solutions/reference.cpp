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

// Highways are {u, v, toll}, lanes are {a, b, c}. Return the least net cost, or nullopt.
optional<long long> cashbackTrip(int n, const vector<array<int, 3>>& highways, const vector<array<int, 3>>& lanes) {
    vector<vector<pair<int, int>>> graph(n + 1), back(n + 1);
    for (auto [u, v, w] : highways) {
        graph[u].push_back({v, w});
        back[v].push_back({u, w});
    }
    vector<long long> start = shortest(graph, 1);
    vector<long long> finish = shortest(back, n);
    optional<long long> best;
    if (start[n] >= 0) best = start[n];
    for (auto [a, b, c] : lanes) {
        if (start[a] < 0 || finish[b] < 0) continue;
        long long cost = start[a] - c + finish[b];
        if (!best || cost < *best) best = cost;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<array<int, 3>> highways(m), lanes(q);
    for (auto& r : highways) cin >> r[0] >> r[1] >> r[2];
    for (auto& r : lanes) cin >> r[0] >> r[1] >> r[2];
    optional<long long> answer = cashbackTrip(n, highways, lanes);
    if (answer) cout << *answer << '\n';
    else cout << "IMPOSSIBLE\n";
    return 0;
}
