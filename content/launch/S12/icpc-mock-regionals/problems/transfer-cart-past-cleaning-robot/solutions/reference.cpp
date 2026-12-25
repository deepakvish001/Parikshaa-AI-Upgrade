#include <bits/stdc++.h>
using namespace std;

int fastestCart(int n, const vector<int>& bay, const vector<pair<int, int>>& edges, const vector<int>& patrol) {
    int L = patrol.size();
    vector<vector<int>> near(n + 1);
    for (auto& e : edges) {
        near[e.first].push_back(e.second);
        near[e.second].push_back(e.first);
    }
    for (int u = 1; u <= n; u++)
        if (bay[u - 1]) near[u].push_back(u);
    if (patrol[0] == 1) return -1;
    if (n == 1) return 0;
    vector<char> seen((n + 1) * L, 0);
    seen[L] = 1;
    vector<pair<int, int>> queue = {{1, 0}};
    for (size_t head = 0; head < queue.size(); head++) {
        auto [u, t] = queue[head];
        int now = patrol[t % L];  // viz: pop
        int then = patrol[(t + 1) % L];
        for (int v : near[u]) {
            if (v == then || (v != u && now == v && then == u)) continue;
            int state = v * L + (t + 1) % L;
            if (!seen[state]) {
                if (v == n) return t + 1;  // viz: done
                seen[state] = 1;
                queue.push_back({v, t + 1});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, L;
    cin >> n >> m >> L;
    vector<int> bay(n), patrol(L);
    for (int& x : bay) cin >> x;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    for (int& x : patrol) cin >> x;
    cout << fastestCart(n, bay, edges, patrol) << '\n';
    return 0;
}
