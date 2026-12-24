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

// Each street is {u, v, minutes}. Return {minute, point}, or {} if impossible.
vector<long long> handover(int n, const vector<array<int, 3>>& streets, int a, int b, int c) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : streets) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    vector<long long> one = shortest(graph, a), two = shortest(graph, b), three = shortest(graph, c);
    vector<long long> best;
    for (int x = 1; x <= n; x++) {
        if (one[x] < 0 || two[x] < 0 || three[x] < 0) continue;
        long long minute = max(one[x], two[x]) + three[x];
        if (best.empty() || minute < best[0]) best = {minute, x};
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, a, b, c;
    cin >> n >> m >> a >> b >> c;
    vector<array<int, 3>> streets(m);
    for (auto& r : streets) cin >> r[0] >> r[1] >> r[2];
    vector<long long> answer = handover(n, streets, a, b, c);
    if (answer.empty()) cout << -1 << '\n';
    else cout << answer[0] << ' ' << answer[1] << '\n';
    return 0;
}
