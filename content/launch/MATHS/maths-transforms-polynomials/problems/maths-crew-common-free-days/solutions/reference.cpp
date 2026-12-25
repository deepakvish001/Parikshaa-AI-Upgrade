#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// Return the m + 1 counts modulo 998244353.
vector<long long> crewCounts(int m, int k, const vector<int>& free_, const vector<int>& senior) {
    int n = free_.size(), size = 1 << m;
    vector<int> all(size, 0), jun(size, 0);
    for (int i = 0; i < n; i++) {
        all[free_[i]]++;
        if (!senior[i]) jun[free_[i]]++;
    }
    for (int b = 0; b < m; b++)
        for (int s = 0; s < size; s++)
            if (!(s >> b & 1)) {
                all[s] += all[s | 1 << b];
                jun[s] += jun[s | 1 << b];
            }
    vector<long long> choose(n + 1, 0), inv(n + 2, 1), g(size), res(m + 1, 0);
    choose[k] = 1;
    for (int i = 2; i <= n; i++) inv[i] = MOD - (MOD / i) * inv[MOD % i] % MOD;
    for (int c = k + 1; c <= n; c++) choose[c] = choose[c - 1] * c % MOD * inv[c - k] % MOD;
    for (int s = 0; s < size; s++) g[s] = (choose[all[s]] - choose[jun[s]] + MOD) % MOD;
    for (int b = 0; b < m; b++)
        for (int s = 0; s < size; s++)
            if (!(s >> b & 1)) g[s] = (g[s] - g[s | 1 << b] + MOD) % MOD;
    for (int days = 0; days < size; days++) {
        int d = __builtin_popcount(days);
        res[d] = (res[d] + g[days]) % MOD;  // viz: day
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, k;
    cin >> m >> n >> k;
    vector<int> free_(n), senior(n);
    for (int& v : free_) cin >> v;
    for (int& v : senior) cin >> v;
    vector<long long> res = crewCounts(m, k, free_, senior);
    for (int d = 0; d <= m; d++) cout << (d ? " " : "") << res[d];
    cout << '\n';
    return 0;
}
