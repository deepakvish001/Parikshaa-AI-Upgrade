#include <bits/stdc++.h>
using namespace std;

// Return {worst number of stranded planes, junction of the new runway}.
pair<long long, int> spareRunway(int n, const vector<long long>& plane, const vector<pair<int, int>>& edges, const vector<int>& runways) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < (int)edges.size(); i++) {
        adj[edges[i].first].push_back({edges[i].second, i});
        adj[edges[i].second].push_back({edges[i].first, i});
    }
    vector<long long> total(n + 1, 0), value(n + 1, 0), deep(n + 1, 0), one(n + 1, 0), two(n + 1, 0), out(n + 1, 0);
    vector<int> have(n + 1, 0), disc(n + 1, 0), low(n + 1, 0), par(n + 1, 0), via(n + 1, -1), ptr(n + 1, 0);
    for (int i = 1; i <= n; i++) total[i] = plane[i - 1];
    for (int x : runways) have[x] = 1;
    int root = runways[0];
    vector<int> order = {root}, st = {root};
    disc[root] = low[root] = 1;
    while (!st.empty()) {
        int u = st.back();
        if (ptr[u] < (int)adj[u].size()) {
            auto [v, e] = adj[u][ptr[u]++];
            if (e == via[u]) continue;
            if (!disc[v]) {
                order.push_back(v);
                disc[v] = low[v] = order.size();
                par[v] = u;
                via[v] = e;
                st.push_back(v);
            } else low[u] = std::min(low[u], disc[v]);
        } else {
            st.pop_back();
            if (par[u]) low[par[u]] = std::min(low[par[u]], low[u]);
        }
    }
    for (int i = n - 1; i >= 1; i--) {
        int u = order[i], p = par[u];
        total[p] = (int)(total[p] + total[u]);
        have[p] += have[u];
        if (low[u] > disc[p] && !have[u]) value[u] = total[u];
        deep[u] = std::max(value[u], one[u]);  // viz: up
        if (deep[u] > one[p]) {
            two[p] = one[p];
            one[p] = deep[u];
        } else if (deep[u] > two[p]) two[p] = deep[u];
    }
    for (int i = 1; i < n; i++) {
        int u = order[i], p = par[u];
        out[u] = std::max(out[p], deep[u] == one[p] ? two[p] : one[p]);
    }
    pair<long long, int> best = {LLONG_MAX, 0};
    for (int u = 1; u <= n; u++) best = std::min(best, {std::max(out[u], one[u]), u});
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, r;
    cin >> n >> m >> r;
    vector<long long> plane(n);
    for (auto& x : plane) cin >> x;
    vector<int> runways(r);
    for (auto& x : runways) cin >> x;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    auto [worst, junction] = spareRunway(n, plane, edges, runways);
    cout << worst << ' ' << junction << '\n';
    return 0;
}
