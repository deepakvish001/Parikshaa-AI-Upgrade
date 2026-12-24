#include <bits/stdc++.h>
using namespace std;

// Each road is {u, v, time, toll}. Return the smallest toll level that arrives within limit, or -1.
int smallestPass(int n, long long limit, const vector<array<int, 4>>& roads) {
    vector<vector<array<int, 3>>> graph(n + 1);
    vector<int> tolls;
    for (auto [u, v, t, toll] : roads) {
        graph[u].push_back({v, t, toll});
        graph[v].push_back({u, t, toll});
        tolls.push_back(toll);
    }
    auto onTime = [&](int level) {
        vector<long long> dist(n + 1, -1);
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
        dist[1] = 0;
        heap.push({0, 1});
        while (!heap.empty()) {
            auto [d, u] = heap.top();
            heap.pop();
            if (d > dist[u]) continue;
            for (auto [v, t, toll] : graph[u]) {
                long long nd = d + t;
                if (toll <= level && (dist[v] == -1 || nd < dist[v])) {
                    dist[v] = nd;  // viz: relax
                    heap.push({nd, v});
                }
            }
        }
        return dist[n] >= 0 && dist[n] <= limit;
    };
    sort(tolls.begin(), tolls.end());
    if (!onTime(tolls.back())) return -1;
    int low = 0, high = (int)tolls.size() - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (onTime(tolls[mid])) high = mid;
        else low = mid + 1;
    }
    return tolls[low];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long limit;
    cin >> n >> m >> limit;
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << smallestPass(n, limit, roads) << '\n';
    return 0;
}
