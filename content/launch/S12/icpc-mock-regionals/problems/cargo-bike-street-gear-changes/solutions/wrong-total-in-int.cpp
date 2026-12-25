#include <bits/stdc++.h>
using namespace std;

// Street j joins u[j] and v[j], needs gear g[j] and takes t[j] seconds.
long long fastestRide(int n, int m, const vector<int>& u, const vector<int>& v, const vector<int>& g,
                      const vector<int>& t) {
    vector<pair<int, int>> keys;
    for (int j = 0; j < m; j++) {
        keys.push_back({u[j], g[j]});
        keys.push_back({v[j], g[j]});
    }
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int total = keys.size();
    vector<vector<pair<int, int>>> links(total);
    auto id = [&](int x, int y) { return int(lower_bound(keys.begin(), keys.end(), make_pair(x, y)) - keys.begin()); };
    for (int j = 0; j < m; j++) {
        int a = id(u[j], g[j]), b = id(v[j], g[j]);
        links[a].push_back({b, t[j]});
        links[b].push_back({a, t[j]});
    }
    for (int i = 1; i < total; i++) {
        if (keys[i].first != keys[i - 1].first) continue;
        int w = keys[i].second - keys[i - 1].second;
        links[i].push_back({i - 1, w});
        links[i - 1].push_back({i, w});
    }
    vector<long long> best(total, LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 0; i < total; i++) {
        if (keys[i].first == 1) {
            best[i] = 0;
            heap.push({0, i});
        }
    }
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > best[x]) continue;
        if (keys[x].first == n) return (int)d;  // viz: arrive
        for (auto [y, w] : links[x]) {
            if (d + w < best[y]) {
                best[y] = d + w;  // viz: better
                heap.push({best[y], y});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m), g(m), t(m);
    for (int j = 0; j < m; j++) cin >> u[j] >> v[j] >> g[j] >> t[j];
    cout << fastestRide(n, m, u, v, g, t) << '\n';
    return 0;
}
