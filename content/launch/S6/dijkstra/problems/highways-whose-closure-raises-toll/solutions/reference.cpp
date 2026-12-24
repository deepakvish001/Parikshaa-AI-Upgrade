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

// Each highway is {u, v, toll}. Return the numbers (from 1) whose closure raises the toll.
vector<int> criticalHighways(int n, const vector<array<int, 3>>& highways) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : highways) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    vector<long long> first = shortest(graph, 1);
    vector<long long> last = shortest(graph, n);
    long long goal = first[n];
    vector<int> found;
    if (goal < 0) return found;
    vector<tuple<long long, long long, int>> stretches;
    for (int i = 0; i < (int)highways.size(); i++) {
        auto [u, v, w] = highways[i];
        for (auto [a, b] : {pair<int, int>{u, v}, pair<int, int>{v, u}})
            if (first[a] >= 0 && first[a] + w + last[b] == goal) stretches.push_back({first[a], first[a] + w, i + 1});
    }
    sort(stretches.begin(), stretches.end());
    long long covered = 0;
    for (size_t j = 0; j < stretches.size(); j++) {
        auto [start, end, number] = stretches[j];
        if (covered <= start && (j + 1 == stretches.size() || get<0>(stretches[j + 1]) >= end)) {
            found.push_back(number);  // viz: alone
        }
        covered = max(covered, end);
    }
    sort(found.begin(), found.end());
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> highways(m);
    for (auto& r : highways) cin >> r[0] >> r[1] >> r[2];
    vector<int> found = criticalHighways(n, highways);
    cout << found.size() << '\n';
    if (!found.empty()) {
        for (int x : found) cout << x << ' ';
        cout << '\n';
    }
    return 0;
}
