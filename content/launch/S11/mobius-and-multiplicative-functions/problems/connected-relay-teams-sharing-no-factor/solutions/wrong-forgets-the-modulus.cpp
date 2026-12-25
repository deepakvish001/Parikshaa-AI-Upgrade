#include <bits/stdc++.h>
using namespace std;

long long countTeams(int n, const vector<int>& codes, const vector<pair<int, int>>& cables) {
    const long long MOD = 1000000007;
    vector<vector<int>> near(n + 1);
    for (auto& [u, v] : cables) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), order{1}, a(n + 1, 0);
    for (size_t i = 0; i < order.size(); i++) {
        int u = order[i];
        for (int v : near[u])
            if (v != parent[u]) {
                parent[v] = u;
                order.push_back(v);
            }
    }
    for (int i = 1; i <= n; i++) a[i] = codes[i - 1];
    int top = *max_element(codes.begin(), codes.end()) + 1;
    vector<int> mu(top, 0);
    vector<vector<int>> divisors(top), stations(top);
    mu[1] = 1;
    for (int d = 1; d < top; d++) {
        for (int x = 2 * d; x < top; x += d) mu[x] -= mu[d];
        if (mu[d])
            for (int x = d; x < top; x += d) divisors[x].push_back(d);
    }
    for (int u : order)
        for (int d : divisors[a[u]]) stations[d].push_back(u);
    vector<long long> ways(n + 1, 1);
    long long total = 0;
    for (int d = 1; d < top; d++) {
        for (int u : stations[d]) ways[u] = 1;
        long long found = 0;
        for (int i = (int)stations[d].size() - 1; i >= 0; i--) {
            int u = stations[d][i], p = parent[u];
            found = (found + ways[u]) % MOD;  // viz: join
            if (p && a[p] % d == 0) ways[p] = (long long)((unsigned long long)ways[p] * (unsigned long long)(ways[u] + 1));
        }
        total = (total + mu[d] * found + MOD) % MOD;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> codes(n);
    for (int& x : codes) cin >> x;
    vector<pair<int, int>> cables(n - 1);
    for (auto& [u, v] : cables) cin >> u >> v;
    cout << countTeams(n, codes, cables) << '\n';
    return 0;
}
