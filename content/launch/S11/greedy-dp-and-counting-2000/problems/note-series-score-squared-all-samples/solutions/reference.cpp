#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Return the sum of the squared scores over all samples, modulo 1000000007.
long long totalScore(int k, vector<int> s) {
    int n = s.size();
    vector<long long> fact(n + 2, 1), inv(n + 2, 1), rec(n + 2, 1);
    for (int i = 2; i <= n; i++) {
        rec[i] = MOD - (MOD / i) * rec[MOD % i] % MOD;
        fact[i] = fact[i - 1] * i % MOD;
        inv[i] = inv[i - 1] * rec[i] % MOD;
    }
    auto choose = [&](int m) -> long long {
        return m >= k ? fact[m] * inv[k] % MOD * inv[m - k] % MOD : 0;
    };
    sort(s.begin(), s.end());
    vector<long long> many(n + 1, 0);
    for (int i = 0, j = 0; i < n; i = j) {
        while (j < n && s[j] == s[i]) j++;
        many[j - i]++;
    }
    vector<int> kinds;
    for (int c = 1; c <= n; c++)
        if (many[c]) kinds.push_back(c);
    long long every = choose(n), total = 0;
    for (int f : kinds) {
        total = (total + many[f] * ((every - choose(n - f) + MOD) % MOD)) % MOD;  // viz: single
        for (int g : kinds) {
            long long pairs = many[f] * many[g] - (f == g ? many[f] : 0);
            if (pairs == 0 || f + g > n) continue;
            long long both = (every - choose(n - f) - choose(n - g) + choose(n - f - g) + 2 * MOD) % MOD;
            total = (total + pairs % MOD * both) % MOD;
        }
        total %= MOD;  // viz: pairs
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> s(n);
    for (int& v : s) cin >> v;
    cout << totalScore(k, s) << '\n';
    return 0;
}
