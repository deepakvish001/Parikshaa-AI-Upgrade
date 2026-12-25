#include <bits/stdc++.h>
using namespace std;

// need[0] is village 1. paths holds {u, v, w}. Return the fewest minutes.
long long rescueTime(int n, int fare, const vector<int>& price, const vector<int>& need, const vector<array<int, 3>>& paths) {
    int bits = price.size();
    vector<vector<pair<int, int>>> adj(n);
    for (auto& p : paths) {
        adj[p[0] - 1].push_back({p[1] - 1, p[2]});
        adj[p[1] - 1].push_back({p[0] - 1, p[2]});
    }
    vector<vector<int>> lands(1 << bits);
    for (int i = 0; i < n; i++) lands[need[i]].push_back(i);
    vector<long long> far(n + (1 << bits), LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    auto reach = [&](int node, long long time) {
        if (time < far[node]) {
            far[node] = time;
            heap.push({time, node});
        }
    };
    reach(0, 0);
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d != far[x]) continue;
        if (x == n - 1) return d;  // viz: take
        if (x < n) {
            reach(n + need[x], d + fare);
            for (auto& [v, w] : adj[x]) reach(v, d + w);
        } else {
            int s = x - n;
            for (int v : lands[s]) reach(v, d);
            for (int b = 0; b < bits; b++) reach(n + (s ^ (1 << b)), (s >> b & 1) ? d : d + price[b]);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, bits, fare;
    cin >> n >> m >> bits >> fare;
    vector<int> price(bits), need(n);
    for (int& x : price) cin >> x;
    for (int& x : need) cin >> x;
    vector<array<int, 3>> paths(m);
    for (auto& p : paths) cin >> p[0] >> p[1] >> p[2];
    cout << rescueTime(n, fare, price, need, paths) << '\n';
    return 0;
}
