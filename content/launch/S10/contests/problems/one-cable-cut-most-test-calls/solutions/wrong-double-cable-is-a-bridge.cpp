#include <bits/stdc++.h>
using namespace std;

// cables[e] is cable e + 1; calls are pairs of towers. Return {cable, lost}.
pair<int, int> weakestCable(int n, const vector<pair<int, int>>& cables, const vector<pair<int, int>>& calls) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (int e = 0; e < (int)cables.size(); e++) {
        auto [u, v] = cables[e];
        near[u].push_back({v, e});
        near[v].push_back({u, e});
    }
    vector<int> tin(n + 1, 0), low(n + 1, 0), parent(n + 1, 0), via(n + 1, -1), depth(n + 1, 0), jump(n + 1, 1);
    vector<int> at(n + 1, 0), order = {1}, stack = {1};
    int clock = 1;
    tin[1] = low[1] = 1;
    while (!stack.empty()) {
        int u = stack.back();
        if (at[u] < (int)near[u].size()) {
            auto [v, e] = near[u][at[u]++];
            if (v == parent[u]) continue;
            if (tin[v]) {
                low[u] = min(low[u], tin[v]);
                continue;
            }
            tin[v] = low[v] = ++clock;
            parent[v] = u;
            via[v] = e;
            depth[v] = depth[u] + 1;
            int j = jump[u];
            jump[v] = depth[u] - depth[j] == depth[j] - depth[jump[j]] ? jump[j] : u;
            order.push_back(v);
            stack.push_back(v);
        } else {
            stack.pop_back();
            if (!stack.empty()) low[stack.back()] = min(low[stack.back()], low[u]);
        }
    }
    auto meet = [&](int a, int b) {
        if (depth[a] < depth[b]) swap(a, b);
        while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : parent[a];
        while (a != b) {
            if (jump[a] != jump[b]) {
                a = jump[a];
                b = jump[b];
            } else {
                a = parent[a];
                b = parent[b];
            }
        }
        return a;
    };
    vector<int> inside(n + 1, 0);
    for (auto [a, b] : calls) {
        inside[a]++;
        inside[b]++;
        inside[meet(a, b)] -= 2;
    }
    int best = 0, lost = 0;
    for (int i = n - 1; i > 0; i--) {
        int v = order[i];
        inside[parent[v]] += inside[v];
        if (low[v] > tin[parent[v]]) {  // viz: bridge
            int e = via[v] + 1, count = inside[v];
            if (count > lost || (count == lost && count && e < best)) {
                best = e;
                lost = count;
            }
        }
    }
    return {best, lost};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> cables(m), calls(k);
    for (auto& [u, v] : cables) cin >> u >> v;
    for (auto& [a, b] : calls) cin >> a >> b;
    auto [cable, lost] = weakestCable(n, cables, calls);
    cout << cable << ' ' << lost << '\n';
    return 0;
}
