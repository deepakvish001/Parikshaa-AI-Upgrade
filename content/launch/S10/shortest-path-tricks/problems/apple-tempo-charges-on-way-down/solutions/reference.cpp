#include <bits/stdc++.h>
using namespace std;

// height[0] is village 1. roads holds {u, v, len}. Return n values.
vector<long long> leastCharge(int n, long long capacity, const vector<int>& height, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> adj(n);
    for (auto& r : roads) {
        adj[r[0] - 1].push_back({r[1] - 1, r[2]});
        adj[r[1] - 1].push_back({r[0] - 1, r[2]});
    }
    long long none = capacity + 1;
    vector<long long> need(n, none);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    need[n - 1] = 0;
    heap.push({height[n - 1], n - 1});
    while (!heap.empty()) {
        auto [key, v] = heap.top();
        heap.pop();
        if (key != need[v] + height[v]) continue;
        for (auto& [u, len] : adj[v]) {  // viz: settle
            long long value = max(0LL, (long long)len + height[v] - height[u] + need[v]);
            if (value < need[u]) {
                need[u] = value;
                heap.push({value + height[u], u});
            }
        }
    }
    for (auto& x : need)
        if (x == none) x = -1;
    return need;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long capacity;
    cin >> n >> m >> capacity;
    vector<int> height(n);
    for (int& h : height) cin >> h;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<long long> need = leastCharge(n, capacity, height, roads);
    for (int i = 0; i < n; i++) cout << need[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
