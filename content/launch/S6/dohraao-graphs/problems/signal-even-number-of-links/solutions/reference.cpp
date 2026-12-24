#include <bits/stdc++.h>
using namespace std;

vector<long long> evenDelays(int n, const vector<array<int, 3>>& links) {
    vector<vector<pair<int, int>>> adj(n);
    for (auto& e : links) {
        adj[e[0] - 1].push_back({e[1] - 1, e[2]});
        adj[e[1] - 1].push_back({e[0] - 1, e[2]});
    }
    const long long big = 1e18;
    vector<long long> best(2 * n, big);
    best[0] = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({0, 0});
    while (!heap.empty()) {
        auto [d, s] = heap.top();
        heap.pop();
        if (d > best[s]) continue;
        int u = s / 2, odd = s % 2;  // viz: take
        for (auto [v, w] : adj[u]) {
            int t = 2 * v + 1 - odd;
            if (d + w < best[t]) {
                best[t] = d + w;
                heap.push({d + w, t});
            }
        }
    }
    vector<long long> answer(n);
    for (int i = 0; i < n; i++) answer[i] = best[2 * i] < big ? best[2 * i] : -1;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> links(m);
    for (auto& e : links) cin >> e[0] >> e[1] >> e[2];
    vector<long long> answer = evenDelays(n, links);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
