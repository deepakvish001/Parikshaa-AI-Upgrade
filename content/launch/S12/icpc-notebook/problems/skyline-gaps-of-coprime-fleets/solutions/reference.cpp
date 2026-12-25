#include <bits/stdc++.h>
using namespace std;

// t[i], h[i] describe boat i. Return the sum modulo 998244353.
long long mastGapSum(const vector<int>& t, const vector<long long>& h) {
    const long long mod = 998244353;
    int n = t.size(), top = *max_element(t.begin(), t.end());
    vector<int> mu(top + 1, 0);
    mu[1] = 1;
    for (int d = 1; d <= top; d++)
        if (mu[d])
            for (int m = 2 * d; m <= top; m += d) mu[m] -= mu[d];
    vector<vector<int>> divisors(top + 1);
    for (int d = 1; d <= top; d++)
        if (mu[d])
            for (int m = d; m <= top; m += d) divisors[m].push_back(d);
    vector<pair<long long, int>> boats(n);
    for (int i = 0; i < n; i++) boats[i] = {h[i], t[i]};
    sort(boats.begin(), boats.end());
    vector<vector<long long>> group(top + 1);
    for (auto& boat : boats)
        for (int d : divisors[boat.second]) group[d].push_back(boat.first);
    vector<long long> power(n + 1, 1);
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 2 % mod;
    long long total = 0;
    for (int d = 1; d <= top; d++) {
        int m = group[d].size();
        if (m == 0) continue;
        long long part = 0;
        for (int i = 0; i < m; i++)
            part = (part + group[d][i] % mod * (power[i] - power[m - 1 - i])) % mod;
        total = (total + mu[d] * part) % mod;  // viz: add
    }
    return (total + mod) % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> h[i];
    cout << mastGapSum(t, h) << '\n';
    return 0;
}
