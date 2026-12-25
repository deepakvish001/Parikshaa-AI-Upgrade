#include <bits/stdc++.h>
using namespace std;

// panel j has weight[j] and is needed by the checks in checks[j] (numbered from 1).
long long openCost(const vector<int>& d, const vector<int>& weight, const vector<vector<int>>& checks) {
    int n = d.size(), size = 1 << n, full = size - 1;
    vector<long long> inside(size, 0), best(size, 0);
    for (size_t j = 0; j < weight.size(); j++) {
        int mask = 0;
        for (int x : checks[j]) mask |= 1 << (x - 1);
        inside[mask] += weight[j];
    }
    for (int b = 0; b < n; b++)
        for (int mask = 0; mask < size; mask++)
            if (mask >> b & 1) inside[mask] += inside[mask ^ (1 << b)];
    for (int mask = 1; mask < size; mask++) {
        long long outside = inside[full] - inside[full ^ mask], low = LLONG_MAX;
        for (int j = 0; j < n; j++) {
            if (!(mask >> j & 1)) continue;
            int rest = mask ^ (1 << j);
            low = min(low, (long long)(int)(best[rest] + d[j] * (outside - inside[rest])));
        }
        best[mask] = low;  // viz: set
    }
    return best[full];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> d(n), weight(m);
    for (int& x : d) cin >> x;
    vector<vector<int>> checks(m);
    for (int j = 0; j < m; j++) {
        int k;
        cin >> weight[j] >> k;
        checks[j].resize(k);
        for (int& x : checks[j]) cin >> x;
    }
    cout << openCost(d, weight, checks) << '\n';
    return 0;
}
