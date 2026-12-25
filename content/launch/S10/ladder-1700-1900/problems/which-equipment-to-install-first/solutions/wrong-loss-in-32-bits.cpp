#include <bits/stdc++.h>
using namespace std;

// each contract is {p, mask}: bit i of mask means kind i is needed
long long minLoss(const vector<int>& t, const vector<pair<int, int>>& contracts) {
    int n = t.size(), full = 1 << n;
    vector<long long> ready(full, 0), best(full, LLONG_MAX);
    for (auto [p, need] : contracts) ready[need] += p;
    for (int i = 0; i < n; i++)
        for (int mask = 0; mask < full; mask++)
            if (mask >> i & 1) ready[mask] += ready[mask ^ (1 << i)];
    best[0] = 0;
    for (int mask = 0; mask + 1 < full; mask++) {
        long long here = best[mask];  // viz: set
        long long rate = ready[full - 1] - ready[mask];
        for (int i = 0; i < n; i++)
            if (!(mask >> i & 1)) best[mask | 1 << i] = min(best[mask | 1 << i], here + (long long)(t[i] * (int)rate));
    }
    return best[full - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    vector<pair<int, int>> contracts(m);
    for (auto& c : contracts) {
        string need;
        cin >> c.first >> need;
        for (int i = 0; i < n; i++)
            if (need[i] == '1') c.second |= 1 << i;
    }
    cout << minLoss(t, contracts) << '\n';
    return 0;
}
