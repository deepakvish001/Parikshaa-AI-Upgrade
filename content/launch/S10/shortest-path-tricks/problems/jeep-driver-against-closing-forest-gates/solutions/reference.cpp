#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, w}. Return the guaranteed time, or -1.
long long guaranteedTime(int n, int closures, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& r : roads) {
        adj[r[0]].push_back({r[1], r[2]});
        adj[r[1]].push_back({r[0], r[2]});
    }
    const long long none = 1000000000000000000LL;
    vector<vector<long long>> layers;
    for (int k = 0; k <= closures; k++) {
        vector<long long> floor(n + 1, 0), value(n + 1, none), choices;
        for (int u = 1; u < n; u++) {
            if ((int)adj[u].size() <= k) {
                floor[u] = none;
                continue;
            }
            for (int j = 1; j <= k; j++) {
                choices.clear();
                for (auto& [v, w] : adj[u]) choices.push_back(w + layers[k - j][v]);
                nth_element(choices.begin(), choices.begin() + j, choices.end());
                floor[u] = max(floor[u], choices[j]);
            }
        }
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
        value[n] = 0;
        heap.push({0, n});
        while (!heap.empty()) {
            auto [d, v] = heap.top();
            heap.pop();
            if (d != value[v]) continue;
            for (auto& [u, w] : adj[v]) {  // viz: settle
                long long time = max(floor[u], d + w);
                if (time < value[u]) {
                    value[u] = time;
                    heap.push({time, u});
                }
            }
        }
        layers.push_back(value);
    }
    return layers[closures][1] < none ? layers[closures][1] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, closures;
    cin >> n >> m >> closures;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << guaranteedTime(n, closures, roads) << '\n';
    return 0;
}
