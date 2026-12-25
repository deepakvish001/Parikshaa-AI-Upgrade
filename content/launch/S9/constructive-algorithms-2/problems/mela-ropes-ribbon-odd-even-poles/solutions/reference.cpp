#include <bits/stdc++.h>
using namespace std;

// need[i] for pole i (1-based). Fill chosen with the pole of each rope; return false if impossible.
bool tieRibbons(int n, const vector<int>& need, const vector<pair<int, int>>& ropes, vector<int>& chosen) {
    int m = ropes.size();
    vector<vector<pair<int, int>>> links(n + 1);
    for (int j = 0; j < m; j++) {
        links[ropes[j].first].push_back({ropes[j].second, j});
        links[ropes[j].second].push_back({ropes[j].first, j});
    }
    vector<int> parent(n + 1, 0), up(n + 1, -1), order, got(n + 1, 0);
    vector<char> seen(n + 1, 0), tree(m, 0);
    for (int root = 1; root <= n; root++) {
        if (seen[root]) continue;
        seen[root] = 1;
        order.push_back(root);
        for (size_t at = order.size() - 1; at < order.size(); at++) {
            int u = order[at];
            for (auto& link : links[u]) {
                int v = link.first;
                if (!seen[v]) {
                    seen[v] = 1;
                    parent[v] = u;
                    up[v] = link.second;
                    tree[link.second] = 1;
                    order.push_back(v);  // viz: join
                }
            }
        }
    }
    chosen.assign(m, 0);
    for (int j = 0; j < m; j++)
        if (!tree[j]) {
            chosen[j] = ropes[j].first;
            got[ropes[j].first] ^= 1;
        }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], j = up[v];
        if (j < 0) {
            if (got[v] != need[v]) return false;
            continue;
        }
        int pole = got[v] != need[v] ? v : parent[v];
        chosen[j] = pole;
        got[pole] ^= 1;  // viz: give
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> need(n + 1, 0), chosen;
    for (int i = 1; i <= n; i++) cin >> need[i];
    vector<pair<int, int>> ropes(m);
    for (auto& rope : ropes) cin >> rope.first >> rope.second;
    if (!tieRibbons(n, need, ropes, chosen)) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    for (int j = 0; j < m; j++) cout << chosen[j] << (j + 1 < m ? ' ' : '\n');
    return 0;
}
