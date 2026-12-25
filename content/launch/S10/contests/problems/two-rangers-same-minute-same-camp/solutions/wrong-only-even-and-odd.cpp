#include <bits/stdc++.h>
using namespace std;

// trails holds {a, b}: a one-way trail from a to b. Return the number of pairs.
long long countPairs(int n, const vector<pair<int, int>>& trails) {
    vector<vector<int>> out(n + 1);
    for (auto [a, b] : trails) out[a].push_back(b);
    vector<int> order(n + 1, 0), low(n + 1, 0), zone(n + 1, 0), nxt(n + 1, 0), level(n + 1, -1), cnt(n + 1, 0);
    vector<int> stk, path;
    vector<vector<int>> zones;
    int clockNow = 0;
    for (int s = 1; s <= n; s++) {
        if (order[s]) continue;
        order[s] = low[s] = ++clockNow;
        stk.push_back(s);
        path.push_back(s);
        while (!path.empty()) {
            int u = path.back();
            if (nxt[u] < (int)out[u].size()) {
                int v = out[u][nxt[u]++];
                if (!order[v]) {
                    order[v] = low[v] = ++clockNow;
                    stk.push_back(v);
                    path.push_back(v);
                } else if (!zone[v]) {
                    low[u] = min(low[u], order[v]);
                }
                continue;
            }
            path.pop_back();
            if (!path.empty()) low[path.back()] = min(low[path.back()], low[u]);
            if (low[u] == order[u]) {
                zones.push_back({});
                int w;
                do {
                    w = stk.back();
                    stk.pop_back();
                    zone[w] = zones.size();
                    zones.back().push_back(w);
                } while (w != u);
            }
        }
    }
    long long total = 0;
    for (auto& members : zones) {
        if (members.size() < 2) continue;
        int root = members.back();
        level[root] = 0;
        vector<int> q = {root};
        int g = 0;
        for (size_t i = 0; i < q.size(); i++) {
            int u = q[i];
            for (int v : out[u]) {
                if (zone[v] != zone[root]) continue;
                if (level[v] < 0) {
                    level[v] = level[u] + 1;
                    q.push_back(v);
                }
                g = __gcd(g, abs(level[u] + 1 - level[v]));  // viz: trail
            }
        }
        if (g % 2 == 0) g = 2; else g = 1;
        for (int u : members) total += cnt[level[u] % g]++;
        for (int u : members) cnt[level[u] % g] = 0;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> trails(m);
    for (auto& [a, b] : trails) cin >> a >> b;
    cout << countPairs(n, trails) << '\n';
    return 0;
}
