#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, w, t}. Return the least minutes or -1.
long long quickestTrip(int n, const vector<array<int, 4>>& roads) {
    vector<vector<array<int, 3>>> out(n + 1);
    for (auto& r : roads) out[r[0]].push_back({r[1], r[2], r[3]});
    vector<long long> best(4 * (n + 1), LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    best[4] = 0;
    heap.push({0, 4});
    while (!heap.empty()) {
        auto [d, state] = heap.top(); heap.pop();  // viz: pop
        int node = state >> 2, used = state >> 1 & 1, last = state & 1;
        if (node == n) return d;
        if (d > best[state]) continue;
        for (auto& [v, w, t] : out[node]) {
            int both = last & t;
            if (both && used) continue;
            int key = v * 4 + 2 * (used | both) + t;
            if (d + w < best[v * 4] && d + w < best[key]) {
                best[v * 4] = d + w;
                best[key] = d + w;
                heap.push({d + w, key});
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
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << quickestTrip(n, roads) << '\n';
    return 0;
}
