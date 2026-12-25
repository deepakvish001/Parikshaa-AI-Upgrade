#include <bits/stdc++.h>
using namespace std;

// Each highway is {u, v, t, f, p}. Return the earliest minute at city n, or -1.
long long earliestArrival(int n, const vector<array<int, 5>>& highways) {
    vector<vector<array<int, 4>>> graph(n + 1);
    for (auto [u, v, t, f, p] : highways) graph[u].push_back({v, t, f, p});
    vector<long long> best(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    best[1] = 0;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [now, u] = heap.top();
        heap.pop();
        if (now > best[u]) continue;
        for (auto [v, t, f, p] : graph[u]) {
            long long leave = now <= f ? f : f + (now - f + p - 1) / p * p;
            long long arrive = leave + t;
            if (best[v] == -1 || arrive < best[v]) {
                best[v] = arrive;  // viz: ride
                heap.push({arrive, v});
            }
        }
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 5>> highways(m);
    for (auto& r : highways)
        for (int& x : r) cin >> x;
    cout << earliestArrival(n, highways) << '\n';
    return 0;
}
