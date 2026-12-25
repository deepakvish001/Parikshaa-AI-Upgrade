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
// edges has pairs {u, v} for the paths u -> v. Return {best score, villages on every best walk}.
pair<int, int> bestWalk(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n + 1);
    for (auto& [u, v] : edges) adj[u].push_back(v);
    vector<int> comp;
    int total = makeGroups(n, adj, comp);
    vector<int> size(total, 0);
    vector<vector<int>> members(total);
    for (int x = 1; x <= n; x++) {
        size[comp[x]]++;
        members[comp[x]].push_back(x);
    }
    vector<int> down(total, 0), above(total, 0), up(total, 0);
    for (int c = 0; c < total; c++) {
        int below = 0;
        for (int x : members[c])
            for (int y : adj[x])
                if (comp[y] != c) below = max(below, down[comp[y]]);
        down[c] = size[c] + below;  // viz: group
    }
    for (int c = total - 1; c >= 0; c--) {
        up[c] = size[c] + above[c];
        for (int x : members[c])
            for (int y : adj[x])
                if (comp[y] != c) above[comp[y]] = max(above[comp[y]], up[c]);
    }
    int best = *max_element(down.begin(), down.end());
    vector<int> used, cover(best + 1, 0), crowded(best + 1, 0);
    for (int c = 0; c < total; c++)
        if (up[c] + down[c] - size[c] == best) {
            used.push_back(c);
            cover[up[c] - size[c]]++;
            cover[up[c]]--;
        }
    int on = 0;
    for (int i = 0; i < best; i++) {
        on += cover[i];
        crowded[i + 1] = crowded[i] + (on > 1);
    }
    int forced = 0;
    for (int c : used)
        if (crowded[up[c]] == crowded[up[c] - size[c]]) forced += size[c];
    return {best, forced};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    auto [best, forced] = bestWalk(n, edges);
    cout << best << ' ' << forced << '\n';
    return 0;
}
