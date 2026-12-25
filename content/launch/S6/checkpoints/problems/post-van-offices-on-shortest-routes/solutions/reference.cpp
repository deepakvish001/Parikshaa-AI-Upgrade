#include <bits/stdc++.h>
using namespace std;

static vector<int> search_from(int source, const vector<vector<int>>& graph) {
    vector<int> dist(graph.size(), -1), order = {source};
    dist[source] = 0;
    for (size_t h = 0; h < order.size(); h++) {
        int u = order[h];
        for (int v : graph[u])
            if (dist[v] < 0) {
                dist[v] = dist[u] + 1;
                order.push_back(v);
            }
    }
    return dist;
}
// roads holds {a, b}. Return {length, possible, certain}.
array<int, 3> routeOffices(int n, const vector<pair<int, int>>& roads) {
    vector<vector<int>> graph(n + 1);
    for (auto& r : roads) {
        graph[r.first].push_back(r.second);
        graph[r.second].push_back(r.first);
    }
    vector<int> start = search_from(1, graph), stop = search_from(n, graph);
    int length = start[n];
    if (length < 0) return {-1, 0, 0};
    vector<int> layer(length + 1, 0);
    for (int v = 1; v <= n; v++)
        if (start[v] >= 0 && start[v] + stop[v] == length) layer[start[v]]++;  // viz: keep
    int possible = 0, certain = 0;
    for (int c : layer) {
        possible += c;
        certain += c == 1;
    }
    return {length, possible, certain};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    auto a = routeOffices(n, roads);
    cout << a[0] << ' ' << a[1] << ' ' << a[2] << '\n';
    return 0;
}
