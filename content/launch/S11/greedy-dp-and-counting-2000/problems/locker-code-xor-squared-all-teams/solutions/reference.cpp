#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Return the sum of the squared master codes of all teams, modulo 1000000007.
long long totalSquares(int k, const vector<int>& v) {
    int n = v.size();
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    auto choose = [&](int a, int b) { return fact[a] * inv[b] % MOD * inv[a - b] % MOD; };
    vector<long long> seen(n + 1, -1);
    auto signedSum = [&](int m) {
        if (seen[m] < 0) {
            long long total = 0;
            for (int j = max(0, k - (n - m)); j <= min(m, k); j++) {
                long long ways = choose(m, j) * choose(n - m, k - j) % MOD;
                total = (total + (j & 1 ? MOD - ways : ways)) % MOD;
            }
            seen[m] = total;
        }
        return seen[m];
    };
    vector<bitset<5000>> columns(30);
    for (int i = 0; i < n; i++)
        for (int p = 0; p < 30; p++)
            if (v[i] >> p & 1) columns[p][i] = 1;
    long long every = signedSum(0), answer = 0;
    int high = 0;
    for (int p = 0; p < 30; p++) {
        for (int q = 0; q < 30; q++) {
            int differ = (columns[p] ^ columns[q]).count();
            long long both = (every - signedSum(columns[p].count()) - signedSum(columns[q].count()) + signedSum(differ) + 2 * MOD) % MOD;
            answer = (answer + both * ((1LL << (p + q)) % MOD)) % MOD;
        }
        high = p;  // viz: bit
    }
    (void)high;
    return answer * power(4, MOD - 2) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << totalSquares(k, v) << '\n';
    return 0;
}
