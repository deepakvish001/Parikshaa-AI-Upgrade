#include <bits/stdc++.h>
using namespace std;

// Track i joins u[i] and v[i], takes w[i] minutes on channel c[i]. Return the fewest minutes, or -1.
long long quickestDrive(int n, int m, int s, const vector<int>& u, const vector<int>& v, const vector<int>& w, const vector<int>& c) {
    if (n == 1) return 0;
    const long long shift = 1LL << 30;
    vector<long long> keys = {shift + s};
    for (int i = 0; i < m; i++) {
        keys.push_back(u[i] * shift + c[i]);
        keys.push_back(v[i] * shift + c[i]);
    }
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    auto where = [&](long long key) { return int(lower_bound(keys.begin(), keys.end(), key) - keys.begin()); };
    int total = keys.size();
    vector<vector<pair<int, long long>>> graph(total);
    for (int i = 1; i < total; i++) {
        if (keys[i] / shift == keys[i - 1] / shift) {
            long long turn = keys[i] - keys[i - 1];
            graph[i].push_back({i - 1, turn});
            graph[i - 1].push_back({i, turn});
        }
    }
    for (int i = 0; i < m; i++) {
        int a = where(u[i] * shift + c[i]), b = where(v[i] * shift + c[i]);
        graph[a].push_back({b, w[i]});
        graph[b].push_back({a, w[i]});
    }
    vector<long long> dist(total, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    int start = where(shift + s);
    dist[start] = 0;
    for (int i = 0; i < total; i++) {
        if (keys[i] / shift == 1) {
            dist[i] = 0;
            heap.push({0, i});
        }
    }
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d != dist[x]) continue;
        if (keys[x] / shift == n) return d;  // viz: pop
        for (auto [y, cost] : graph[x]) {
            if (dist[y] < 0 || d + cost < dist[y]) {
                dist[y] = d + cost;
                heap.push({d + cost, y});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s;
    cin >> n >> m >> s;
    vector<int> u(m), v(m), w(m), c(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> w[i] >> c[i];
    cout << quickestDrive(n, m, s, u, v, w, c) << '\n';
    return 0;
}
