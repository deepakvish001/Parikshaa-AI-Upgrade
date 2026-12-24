#include <bits/stdc++.h>
using namespace std;

// Each highway is {u, v, toll}. Return the least money from city 1 to city n, or -1.
long long cheapestWithCard(int n, int k, const vector<array<int, 3>>& highways) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto [u, v, w] : highways) {
        graph[u].push_back({v, w});
        graph[v].push_back({u, w});
    }
    vector<long long> dist((n + 1) * k, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    dist[k] = 0;
    heap.push({0, k});
    while (!heap.empty()) {
        auto [d, state] = heap.top();
        heap.pop();
        if (d > dist[state]) continue;
        int u = state / k, c = state % k;
        int step = (c + 1) % k;
        for (auto [v, w] : graph[u]) {
            long long nd = c == k - 1 ? d : d + w;
            int into = v * k + step;
            if (dist[into] == -1 || nd < dist[into]) {
                dist[into] = nd;  // viz: move
                heap.push({nd, into});
            }
        }
    }
    long long best = -1;
    for (int c = 0; c < k; c++) {
        long long x = dist[n * k + c];
        if (x >= 0 && (best < 0 || x < best)) best = x;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> highways(m);
    for (auto& r : highways) cin >> r[0] >> r[1] >> r[2];
    cout << cheapestWithCard(n, k, highways) << '\n';
    return 0;
}
