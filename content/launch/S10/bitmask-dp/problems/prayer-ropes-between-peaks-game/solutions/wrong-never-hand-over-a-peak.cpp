#include <bits/stdc++.h>
using namespace std;

// value[i] is for peak i + 1, ropes holds pairs (u, v). Return the margin.
long long bestMargin(const vector<long long>& value, const vector<pair<int, int>>& ropes) {
    int n = value.size(), m = ropes.size();
    vector<int> around(n, 0);
    for (int i = 0; i < m; i++) {
        around[ropes[i].first - 1] |= 1 << i;
        around[ropes[i].second - 1] |= 1 << i;
    }
    vector<long long> best(1 << m, 0);
    for (int mask = (1 << m) - 2; mask >= 0; mask--) {
        long long top = LLONG_MIN;
        int wins = 0, safe = 0;
        for (int i = 0; i < m; i++) {
            if (mask >> i & 1) continue;
            int x = around[ropes[i].first - 1] & ~(mask | 1 << i), y = around[ropes[i].second - 1] & ~(mask | 1 << i);
            if (!x || !y) wins |= 1 << i;
            if (__builtin_popcount(x) != 1 && __builtin_popcount(y) != 1) safe |= 1 << i;
        }
        for (int i = 0; i < m; i++) {
            if (mask >> i & 1) continue;
            if (!wins && safe && !(safe >> i & 1)) continue;
            int after = mask | 1 << i;
            int u = ropes[i].first - 1, v = ropes[i].second - 1;
            long long gain = 0;
            if ((after & around[u]) == around[u]) gain = value[u];
            if ((after & around[v]) == around[v]) gain += value[v];
            top = max(top, gain ? gain + best[after] : -best[after]);
        }
        best[mask] = top;  // viz: set
    }
    return best[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> value(n);
    for (auto& x : value) cin >> x;
    vector<pair<int, int>> ropes(m);
    for (auto& [u, v] : ropes) cin >> u >> v;
    cout << bestMargin(value, ropes) << '\n';
    return 0;
}
