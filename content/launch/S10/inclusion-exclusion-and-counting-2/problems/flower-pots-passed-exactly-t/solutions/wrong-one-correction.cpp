#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long countRoutes(int n, int m, int t, vector<pair<int, int>> pots) {
    int k = pots.size();
    int top = max(n + m, k);
    vector<long long> fact(top + 1, 1), inverse(top + 1, 1);
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[top];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[top] = result;
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    auto choose = [&](int a, int b) {
        return fact[a] * inverse[b] % MOD * inverse[a - b] % MOD;
    };
    sort(pots.begin(), pots.end());
    vector<vector<long long>> link(k, vector<long long>(k, 0));
    vector<long long> after(k), chain(k);
    for (int i = 0; i < k; i++) {
        auto [x, y] = pots[i];
        for (int j = 0; j < i; j++) {
            auto [px, py] = pots[j];
            if (py <= y) link[i][j] = choose(x - px + y - py, x - px);
        }
        after[i] = choose(n - x + m - y, n - x);
        chain[i] = choose(x + y, x);
    }
    vector<long long> sums = {choose(n + m, n)};
    for (int size = 1; size <= k; size++) {
        long long sum = 0;
        for (int i = 0; i < k; i++) sum = (sum + chain[i] * after[i]) % MOD;
        sums.push_back(sum);  // viz: level
        vector<long long> longer(k, 0);
        for (int i = 0; i < k; i++)
            for (int j = 0; j < i; j++)
                longer[i] = (longer[i] + chain[j] * link[i][j]) % MOD;
        chain = longer;
    }
    long long total = 0;
    for (int j = t; j <= min(t + 1, k); j++) {
        long long term = choose(j, t) * sums[j] % MOD;
        total = (total + ((j - t) % 2 == 0 ? term : MOD - term)) % MOD;  // viz: undo
    }
    return total;
}

int main() {
    int n, m, k, t;
    cin >> n >> m >> k >> t;
    vector<pair<int, int>> pots(k);
    for (auto& p : pots) cin >> p.first >> p.second;
    cout << countRoutes(n, m, t, pots) << '\n';
    return 0;
}
