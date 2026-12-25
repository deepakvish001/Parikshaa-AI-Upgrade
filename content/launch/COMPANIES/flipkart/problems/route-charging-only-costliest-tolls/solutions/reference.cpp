#include <bits/stdc++.h>
using namespace std;

// Road j joins u[j] and v[j] with toll w[j]. Return the smallest amount from 1 to n, or -1.
long long cheapestTrip(int n, int m, int K, const vector<int>& u, const vector<int>& v, const vector<long long>& w) {
    vector<vector<pair<int, long long>>> near(n + 1);
    for (int j = 0; j < m; j++) {
        near[u[j]].push_back({v[j], w[j]});
        near[v[j]].push_back({u[j], w[j]});
    }
    vector<long long> levels = w;
    levels.push_back(0);
    sort(levels.begin(), levels.end());
    levels.erase(unique(levels.begin(), levels.end()), levels.end());
    long long best = -1;
    for (long long level : levels) {
        vector<long long> dist(n + 1, -1);
        dist[1] = 0;
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
        heap.push({0, 1});
        while (!heap.empty()) {
            auto [d, at] = heap.top();
            heap.pop();
            if (d > dist[at]) continue;
            if (at == n) break;
            for (auto& [to, toll] : near[at]) {
                long long step = d + (toll > level ? toll - level : 0);
                if (dist[to] < 0 || step < dist[to]) {
                    dist[to] = step;
                    heap.push({step, to});
                }
            }
        }
        if (dist[n] < 0) return -1;
        long long total = dist[n] + (long long)K * level;
        if (best < 0 || total < best) best = total;  // viz: try
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, K;
    cin >> n >> m >> K;
    vector<int> u(m), v(m);
    vector<long long> w(m);
    for (int j = 0; j < m; j++) cin >> u[j] >> v[j] >> w[j];
    cout << cheapestTrip(n, m, K, u, v, w) << '\n';
    return 0;
}
