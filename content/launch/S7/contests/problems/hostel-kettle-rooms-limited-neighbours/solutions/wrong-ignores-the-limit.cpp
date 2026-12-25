#include <bits/stdc++.h>
using namespace std;

long long cheapestKettles(const vector<int>& c, const vector<pair<int, int>>& edges, int k) {
    int n = c.size();
    k = n + 1;
    vector<vector<int>> near(n + 1);
    for (auto& e : edges) {
        near[e.first].push_back(e.second);
        near[e.second].push_back(e.first);
    }
    vector<int> up(n + 1, 0), order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (int u : near[v])
            if (u != up[v]) {
                up[u] = v;
                order.push_back(u);
            }
    }
    const long long huge = 1LL << 60;
    vector<long long> own(n + 1), spare(n + 1), child(n + 1), parent(n + 1);
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        long long rest = 0, extra = huge;
        vector<long long> gains;
        for (int u : near[v]) {
            if (u == up[v]) continue;
            long long alone = min(own[u], child[u]);
            rest += alone;
            extra = min(extra, spare[u] - alone);
            if (alone > parent[u]) gains.push_back(alone - parent[u]);
        }
        sort(gains.rbegin(), gains.rend());
        long long kettle = c[v - 1] + rest;
        long long taken = 0, held = 0;
        for (int j = 0; j < (int)gains.size() && j < k; j++) {
            taken += gains[j];
            if (j < k - 1) held += gains[j];
        }
        own[v] = kettle - taken;
        spare[v] = kettle - held;
        child[v] = rest + extra;
        parent[v] = rest;  // viz: room
    }
    return min(own[1], child[1]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    vector<pair<int, int>> edges(n - 1);
    for (auto& e : edges) cin >> e.first >> e.second;
    cout << cheapestKettles(c, edges, k) << '\n';
    return 0;
}
