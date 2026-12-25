#include <bits/stdc++.h>
using namespace std;

static int mostBridges(int n, const vector<vector<array<int, 3>>>& adj, long long fee) {
    typedef tuple<long long, int, int> T;
    vector<pair<long long, int>> best(n + 1, {LLONG_MAX, 0});
    priority_queue<T, vector<T>, greater<T>> heap;
    best[1] = {0, 0};
    heap.push({0, 0, 1});
    while (!heap.empty()) {
        auto [cost, minus, u] = heap.top();
        heap.pop();
        if (make_pair(cost, minus) != best[u]) continue;
        if (u == n) return -minus;
        for (auto& e : adj[u]) {
            pair<long long, int> label = {cost + e[1] + fee * e[2], minus - e[2]};
            if (label < best[e[0]]) {
                best[e[0]] = label;
                heap.push({label.first, label.second, e[0]});
            }
        }
    }
    return n + 1;
}

// roads holds {u, v, len, wood}. Return the smallest fee, or -1.
long long smallestFee(int n, const vector<array<int, 4>>& roads, int limit) {
    vector<vector<array<int, 3>>> adj(n + 1);
    long long low = 0, high = 1;
    for (auto& r : roads) {
        adj[r[0]].push_back({r[1], r[2], r[3]});
        adj[r[1]].push_back({r[0], r[2], r[3]});
        high += r[2];
    }
    if (mostBridges(n, adj, high) > limit) return -1;
    while (low < high) {
        long long mid = (low + high) / 2;
        int count = mostBridges(n, adj, mid);  // viz: try
        if (count <= limit) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, limit;
    cin >> n >> m >> limit;
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << smallestFee(n, roads, limit) << '\n';
    return 0;
}
