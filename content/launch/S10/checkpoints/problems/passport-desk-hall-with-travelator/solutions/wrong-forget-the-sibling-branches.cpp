#include <bits/stdc++.h>
using namespace std;

// p[i], c[i] belong to hall i + 1. edges holds {u, v, w} with halls numbered from 1. Return {total, hall}.
pair<long long, int> bestDesk(int n, const vector<int>& p, const vector<long long>& c, const vector<array<int, 3>>& edges) {
    vector<vector<pair<int, int>>> adj(n);
    for (auto& e : edges) {
        adj[e[0] - 1].push_back({e[1] - 1, e[2]});
        adj[e[1] - 1].push_back({e[0] - 1, e[2]});
    }
    vector<int> parent(n, -1), length(n, 0), order{0};
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (auto [to, w] : adj[v]) {
            if (to != parent[v]) {
                parent[to] = v;
                length[to] = w;
                order.push_back(to);
            }
        }
    }
    long long people = 0;
    vector<long long> sub(n), down(n, 0), depth(n, 0), walk(n, 0), up(n, 0);
    for (int v = 0; v < n; v++) sub[v] = p[v], people += p[v];
    for (int i = 1; i < n; i++) {
        int v = order[i];
        depth[v] = depth[parent[v]] + length[v];
        walk[0] += p[v] * depth[v];
    }
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], above = parent[v];
        sub[above] += sub[v];
        down[above] = max({down[above], down[v], length[v] * sub[v]});  // viz: down
    }
    for (int v : order) {
        long long first = 0, second = 0;
        for (auto [to, w] : adj[v]) {
            if (to == parent[v]) continue;
            long long value = max(down[to], w * sub[to]);
            if (value > first) second = first, first = value;
            else if (value > second) second = value;
        }
        for (auto [to, w] : adj[v]) {
            if (to == parent[v]) continue;
            long long sibling = max(down[to], w * sub[to]) == first ? second : first;
            up[to] = max(w * (people - sub[to]), up[v]);
            (void)sibling;
            walk[to] = walk[v] + w * (people - 2 * sub[to]);  // viz: move
        }
    }
    pair<long long, int> best{LLONG_MAX, 0};
    for (int v = 0; v < n; v++) best = min(best, make_pair(c[v] + walk[v] - max(down[v], up[v]), v + 1));
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    vector<long long> c(n);
    for (auto& x : p) cin >> x;
    for (auto& x : c) cin >> x;
    vector<array<int, 3>> edges(n - 1);
    for (auto& e : edges) cin >> e[0] >> e[1] >> e[2];
    auto [total, hall] = bestDesk(n, p, c, edges);
    cout << total << ' ' << hall << '\n';
    return 0;
}
