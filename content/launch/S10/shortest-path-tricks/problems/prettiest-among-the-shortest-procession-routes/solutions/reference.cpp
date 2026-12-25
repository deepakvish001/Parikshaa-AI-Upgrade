#include <bits/stdc++.h>
using namespace std;

// roads holds {u, v, len, view}. Return the largest score, or -1.
int bestView(int n, const vector<array<int, 4>>& roads) {
    vector<vector<array<int, 3>>> adj(n + 1);
    for (auto& r : roads) {
        adj[r[0]].push_back({r[1], r[2], r[3]});
        adj[r[1]].push_back({r[0], r[2], r[3]});
    }
    vector<long long> far(n + 1, LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    vector<int> order;
    far[1] = 0;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [d, u] = heap.top();
        heap.pop();
        if (d != far[u]) continue;
        order.push_back(u);
        for (auto& e : adj[u])
            if (d + e[1] < far[e[0]]) {
                far[e[0]] = d + e[1];
                heap.push({far[e[0]], e[0]});
            }
    }
    if (far[n] == LLONG_MAX) return -1;
    vector<array<int, 3>> tight;
    vector<int> scores;
    for (int u : order)
        for (auto& e : adj[u])
            if (far[u] + e[1] == far[e[0]]) {
                tight.push_back({u, e[0], e[2]});
                scores.push_back(e[2]);
            }
    sort(scores.begin(), scores.end());
    int low = 0, high = (int)scores.size() - 1;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        vector<int> total(n + 1, -n);
        total[1] = 0;
        for (auto& e : tight) total[e[1]] = max(total[e[1]], total[e[0]] + (e[2] >= scores[mid] ? 1 : -1));
        if (total[n] >= 0) low = mid;  // viz: guess
        else high = mid - 1;
    }
    return scores[low];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 4>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << bestView(n, roads) << '\n';
    return 0;
}
