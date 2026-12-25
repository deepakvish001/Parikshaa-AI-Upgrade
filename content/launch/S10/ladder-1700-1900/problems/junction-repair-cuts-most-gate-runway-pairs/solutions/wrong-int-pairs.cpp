#include <bits/stdc++.h>
using namespace std;

// Return {most lost flight paths, junction}.
pair<long long, int> worstJunction(int n, const vector<int>& gates, const vector<int>& runways, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n + 1);
    for (auto [u, v] : edges) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<long long> g(n + 1, 0), r(n + 1, 0), apartG(n + 1, 0), apartR(n + 1, 0), apart(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        g[i] = gates[i - 1];
        r[i] = runways[i - 1];
    }
    vector<int> disc(n + 1, 0), low(n + 1, 0), par(n + 1, 0), ptr(n + 1, 0), st, part;
    pair<long long, int> best = {0, 1};
    int clock = 0;
    for (int root = 1; root <= n; root++) {
        if (disc[root]) continue;
        disc[root] = low[root] = ++clock;
        st = {root};
        part = {root};
        while (!st.empty()) {
            int u = st.back();
            if (ptr[u] < (int)adj[u].size()) {
                int v = adj[u][ptr[u]++];
                if (!disc[v]) {
                    disc[v] = low[v] = ++clock;
                    par[v] = u;
                    st.push_back(v);
                    part.push_back(v);
                } else low[u] = std::min(low[u], disc[v]);
                continue;
            }
            st.pop_back();
            int p = par[u];
            if (!p) continue;
            g[p] += g[u];
            r[p] += r[u];
            low[p] = std::min(low[p], low[u]);
            if (low[u] >= disc[p]) {
                apartG[p] += g[u];
                apartR[p] += r[u];
                apart[p] += g[u] * r[u];  // viz: piece
            }
        }
        for (int x : part) {
            long long restG = g[root] - apartG[x] - gates[x - 1];
            long long restR = r[root] - apartR[x] - runways[x - 1];
            long long lost = (int)((int)g[root] * (unsigned)r[root]) - apart[x] - (int)((int)restG * (unsigned)restR);
            if (lost > best.first || (lost == best.first && x < best.second)) best = {lost, x};
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> gates(n), runways(n);
    for (auto& x : gates) cin >> x;
    for (auto& x : runways) cin >> x;
    vector<pair<int, int>> edges(m);
    for (auto& e : edges) cin >> e.first >> e.second;
    auto [lost, junction] = worstJunction(n, gates, runways, edges);
    cout << lost << ' ' << junction << '\n';
    return 0;
}
