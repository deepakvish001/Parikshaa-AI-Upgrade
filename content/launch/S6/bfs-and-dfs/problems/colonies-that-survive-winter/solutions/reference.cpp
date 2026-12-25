#include <bits/stdc++.h>
using namespace std;

// g[i-1] is the grain of nest i. Return {surviving colonies, nests in them}.
pair<int, int> winterSurvivors(int n, const vector<long long>& g, const vector<int>& u, const vector<int>& v, long long need) {
    vector<vector<int>> trail(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        trail[u[i]].push_back(v[i]);
        trail[v[i]].push_back(u[i]);
    }
    vector<int> seen(n + 1, 0);
    int alive = 0, nests = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        vector<int> todo{start};
        long long grain = 0;
        int members = 0;
        while (!todo.empty()) {
            int x = todo.back();
            todo.pop_back();
            grain += g[x - 1];  // viz: add
            members++;
            for (int y : trail[x])
                if (!seen[y]) {
                    seen[y] = 1;
                    todo.push_back(y);
                }
        }
        if (grain >= need * members) {
            alive++;
            nests += members;
        }
    }
    return {alive, nests};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long need;
    cin >> n >> m >> need;
    vector<long long> g(n);
    for (auto& x : g) cin >> x;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    auto [alive, nests] = winterSurvivors(n, g, u, v, need);
    cout << alive << ' ' << nests << '\n';
    return 0;
}
