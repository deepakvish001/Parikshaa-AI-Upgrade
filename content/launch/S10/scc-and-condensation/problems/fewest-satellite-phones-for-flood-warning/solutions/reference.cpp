#include <bits/stdc++.h>
using namespace std;

// Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
int makeGroups(int n, const vector<vector<int>>& adj, vector<int>& comp) {
    vector<int> seen(n + 1, 0), low(n + 1, 0), ptr(n + 1, 0), work, held;
    comp.assign(n + 1, -1);
    int timer = 0, total = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = low[start] = ++timer;
        held.push_back(start);
        work.push_back(start);
        while (!work.empty()) {
            int u = work.back();
            if (ptr[u] < (int)adj[u].size()) {
                int v = adj[u][ptr[u]++];
                if (!seen[v]) {
                    seen[v] = low[v] = ++timer;
                    held.push_back(v);
                    work.push_back(v);
                } else if (comp[v] < 0 && seen[v] < low[u]) {
                    low[u] = seen[v];
                }
            } else {
                work.pop_back();
                if (!work.empty() && low[u] < low[work.back()]) low[work.back()] = low[u];
                if (low[u] == seen[u]) {
                    int x;
                    do {
                        x = held.back();
                        held.pop_back();
                        comp[x] = total;
                    } while (x != u);
                    total++;
                }
            }
        }
    }
    return total;
}
// cost[i] and radio[i] are for village i. edges has pairs {u, v}. Return {phones, total}.
pair<long long, long long> warningPlan(int n, const vector<int>& cost, const vector<int>& radio, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n + 1);
    for (auto& [u, v] : edges) adj[u].push_back(v);
    vector<int> comp;
    int totalGroups = makeGroups(n, adj, comp);
    vector<int> fed(totalGroups, 0), heard(totalGroups, 0), cheap(totalGroups, 1000000000);
    for (auto& [u, v] : edges)
        if (comp[u] != comp[v]) fed[comp[v]] = 1;
    for (int x = 1; x <= n; x++) {
        int c = comp[x];
        cheap[c] = min(cheap[c], cost[x]);
        if (radio[x]) heard[c] = 1;
    }
    long long phones = 0, total = 0;
    for (int c = 0; c < totalGroups; c++) {
        if (!fed[c] && !heard[c]) {  // viz: group
            phones++;
            total += cheap[c];
        }
    }
    return {phones, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> cost(n + 1), radio(n + 1);
    for (int i = 1; i <= n; i++) cin >> cost[i];
    for (int i = 1; i <= n; i++) cin >> radio[i];
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    auto [phones, total] = warningPlan(n, cost, radio, edges);
    cout << phones << ' ' << total << '\n';
    return 0;
}
