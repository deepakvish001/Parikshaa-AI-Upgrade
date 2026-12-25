#include <bits/stdc++.h>
using namespace std;

long long fastest_trip(int n, const vector<array<int, 4>>& roads) {
    if (n == 1) return 0;
    vector<pair<int, int>> keys = {{1, 0}};
    for (auto& r : roads) {
        keys.push_back({r[0], r[2]});
        keys.push_back({r[1], r[2]});
    }
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int total = keys.size();
    vector<vector<pair<int, int>>> g(total);
    for (int i = 1; i < total; i++)
        if (keys[i].first == keys[i - 1].first) {
            g[i - 1].push_back({i, keys[i].second - keys[i - 1].second});
            g[i].push_back({i - 1, 0});
        }
    auto id = [&](int p, int f) {
        return (int)(lower_bound(keys.begin(), keys.end(), make_pair(p, f)) - keys.begin());
    };
    for (auto& r : roads) {
        int a = id(r[0], r[2]), b = id(r[1], r[2]);
        g[a].push_back({b, r[3]});
        g[b].push_back({a, r[3]});
    }
    vector<long long> dist(total, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    int start = id(1, 0);
    dist[start] = 0;
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, x] = heap.top();  // viz: pop
        heap.pop();
        if (d > dist[x]) continue;
        if (keys[x].first == n) return d;
        for (auto [y, cost] : g[x])
            if (dist[y] < 0 || d + cost < dist[y]) {
                dist[y] = d + cost;
                heap.push({dist[y], y});
            }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << fastest_trip(n, roads) << '\n';
}
