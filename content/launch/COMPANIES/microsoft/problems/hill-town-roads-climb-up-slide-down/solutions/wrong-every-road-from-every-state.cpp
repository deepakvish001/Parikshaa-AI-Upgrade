#include <bits/stdc++.h>
using namespace std;

struct Road {
    int to, f, w;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> roads(m);
    vector<pair<int, int>> keys = {{1, 0}};
    for (auto& r : roads) {
        cin >> r[0] >> r[1] >> r[2] >> r[3];
        keys.push_back({r[0], r[2]});
        keys.push_back({r[1], r[2]});
    }
    if (n == 1) {
        cout << 0 << '\n';
        return 0;
    }
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    auto id = [&](int p, int f) {
        return (int)(lower_bound(keys.begin(), keys.end(), make_pair(p, f)) - keys.begin());
    };
    vector<vector<Road>> g(n + 1);
    for (auto& r : roads) {
        g[r[0]].push_back({id(r[1], r[2]), r[2], r[3]});
        g[r[1]].push_back({id(r[0], r[2]), r[2], r[3]});
    }
    vector<long long> dist(keys.size(), LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    int start = id(1, 0);
    dist[start] = 0;
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > dist[x]) continue;
        int place = keys[x].first, level = keys[x].second;
        if (place == n) {
            cout << d << '\n';
            return 0;
        }
        for (const Road& r : g[place]) {
            long long t = d + max(0, r.f - level) + r.w;
            if (t < dist[r.to]) {
                dist[r.to] = t;
                heap.push({t, r.to});
            }
        }
    }
    cout << -1 << '\n';
}
