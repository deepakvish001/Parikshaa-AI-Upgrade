#include <bits/stdc++.h>
using namespace std;

// roads holds the pairs {a, b}. Return the fewest minutes, or -1.
int fewestMinutes(int n, const vector<pair<int, int>>& roads, int s, int h) {
    vector<vector<int>> adj(n + 1);
    for (auto [a, b] : roads) {
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    vector<int> d(n + 1, -1), order = {s};
    d[s] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        for (int v : adj[u]) {
            if (d[v] < 0) {
                d[v] = d[u] + 1;  // viz: reach
                order.push_back(v);
            }
        }
    }
    if (d[1] < 0 || d[h] < 0) return -1;
    return d[1] + d[h];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, h;
    cin >> n >> m >> s >> h;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    cout << fewestMinutes(n, roads, s, h) << '\n';
    return 0;
}
