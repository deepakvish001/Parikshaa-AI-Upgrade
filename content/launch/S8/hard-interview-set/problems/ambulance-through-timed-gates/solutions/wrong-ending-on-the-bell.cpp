#include <bits/stdc++.h>
using namespace std;

long long earliestArrival(int n, const vector<array<int, 5>>& roads) {
    vector<vector<array<int, 4>>> graph(n + 1);
    for (auto [u, v, w, g, r] : roads) {
        if (w > g) continue;
        graph[u].push_back({v, w, g, g + r});
        graph[v].push_back({u, w, g, g + r});
    }
    vector<long long> best(n + 1, -1);
    best[1] = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> queue;
    queue.push({0, 1});
    while (!queue.empty()) {
        auto [t, u] = queue.top();
        queue.pop();
        if (t > best[u]) continue;
        if (u == n) return t;
        for (auto [v, w, g, c] : graph[u]) {
            long long p = t % c;
            long long start = p + w < g || (p == 0 && w <= g) ? t : t + c - p;
            long long arrive = start + w;  // viz: road
            if (best[v] < 0 || arrive < best[v]) {
                best[v] = arrive;
                queue.push({arrive, v});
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
    vector<array<int, 5>> roads(m);
    for (auto& road : roads)
        for (int& x : road) cin >> x;
    cout << earliestArrival(n, roads) << '\n';
    return 0;
}
