#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

// y[i], z[i] are the stands of aircraft i on the last two days. Return the count modulo MOD.
long long todayPlans(const vector<int>& y, const vector<int>& z) {
    int n = y.size();
    vector<long long> fact(2 * n + 1, 1), inv(2 * n + 1, 1);
    for (int i = 1; i <= 2 * n; i++) {
        fact[i] = fact[i - 1] * i % MOD;
        if (i > 1) inv[i] = (MOD - (MOD / i) * inv[MOD % i] % MOD) % MOD;
    }
    for (int i = 2; i <= 2 * n; i++) inv[i] = inv[i] * inv[i - 1] % MOD;
    auto choose = [&](int a, int b) { return fact[a] * inv[b] % MOD * inv[a - b] % MOD; };
    vector<int> byZ(n + 1), seen(n, 0);
    for (int i = 0; i < n; i++) byZ[z[i]] = i;
    vector<long long> ways = {1};
    for (int first = 0; first < n; first++) {
        int length = 0;
        for (int i = first; !seen[i]; i = byZ[y[i]]) {
            seen[i] = 1;
            length++;
        }
        if (length == 0) continue;
        vector<long long> part(length + 1, 1);
        if (length == 1) part[1] = 2;
        for (int k = 1; k <= length && length > 1; k++) part[k] = (choose(2 * length - k, k) + choose(2 * length - k - 1, k - 1)) % MOD;
        vector<long long> merged(ways.size() + length, 0);  // viz: cycle
        for (int k = 0; k <= length; k++)
            for (size_t j = 0; j < ways.size(); j++) merged[j + k] = (merged[j + k] + part[k] * ways[j]) % MOD;
        ways = merged;  // viz: merge
    }
    long long total = 0;
    for (int k = 0; k <= n; k++) {
        long long term = ways[k] * fact[n - k] % MOD;
        total = (total + (k % 2 ? MOD - term : term)) % MOD;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> y(n), z(n);
    for (int& v : y) cin >> v;
    for (int& v : z) cin >> v;
    cout << todayPlans(y, z) << '\n';
    return 0;
}
