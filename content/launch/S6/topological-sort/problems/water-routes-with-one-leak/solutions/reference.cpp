#include <bits/stdc++.h>
using namespace std;

// canals holds {u, v, w}. Return the number of routes modulo 1000000007.
int countRoutes(int n, const vector<array<int, 3>>& canals) {
    const int mod = 1000000007;
    vector<vector<pair<int, int>>> out(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (auto& c : canals) {
        out[c[0]].push_back({c[1], c[2]});
        waiting[c[1]]++;
    }
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) order.push_back(g);
    vector<int> clean(n + 1, 0), leaky(n + 1, 0);
    clean[1] = 1;
    for (size_t i = 0; i < order.size(); i++) {
        int g = order[i];
        for (auto [v, w] : out[g]) {
            if (w) {
                leaky[v] = (leaky[v] + clean[g]) % mod;
            } else {
                clean[v] = (clean[v] + clean[g]) % mod;
                leaky[v] = (leaky[v] + leaky[g]) % mod;
            }
            if (--waiting[v] == 0) order.push_back(v);  // viz: pass
        }
    }
    return (clean[n] + leaky[n]) % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> canals(m);
    for (auto& c : canals) cin >> c[0] >> c[1] >> c[2];
    cout << countRoutes(n, canals) << '\n';
    return 0;
}
