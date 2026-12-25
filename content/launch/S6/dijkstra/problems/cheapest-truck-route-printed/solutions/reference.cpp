#include <bits/stdc++.h>
using namespace std;

// Each road is {u, v, toll}. Return {total, 1, ..., n}, or {} if there is no route.
vector<long long> routeSheet(int n, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : roads) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    vector<long long> dist(n + 1, -1);
    vector<int> hops(n + 1, 0), came(n + 1, 0);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    dist[1] = 0;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : graph[u]) {
            long long nd = d + w;
            if (dist[v] == -1 || nd < dist[v]) {
                dist[v] = nd, hops[v] = hops[u] + 1, came[v] = u;  // viz: better
                heap.push({nd, v});
            } else if (nd == dist[v] && make_pair(hops[u] + 1, u) < make_pair(hops[v], came[v])) {
                hops[v] = hops[u] + 1, came[v] = u;  // viz: tie
            }
        }
    }
    if (dist[n] == -1) return {};
    vector<long long> route{n};
    while (route.back() != 1) route.push_back(came[route.back()]);
    route.push_back(dist[n]);
    reverse(route.begin(), route.end());
    return route;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<long long> answer = routeSheet(n, roads);
    if (answer.empty()) {
        cout << -1 << '\n';
        return 0;
    }
    cout << answer[0] << '\n';
    for (size_t i = 1; i < answer.size(); i++) cout << answer[i] << ' ';
    cout << '\n';
    return 0;
}
