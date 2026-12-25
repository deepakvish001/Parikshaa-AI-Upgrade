#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
static long long fact[30005], inv[30005];

long long power(long long b, long long e) {
    long long out = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) out = out * b % MOD;
    return out;
}

long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

long long totalBright(int k, const vector<int>& l, const vector<int>& r) {
    int n = l.size();
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    vector<pair<int, int>> points;
    for (int i = 0; i < n; i++) {
        points.push_back({l[i], 1});
        points.push_back({r[i], -1});
    }
    sort(points.begin(), points.end());
    long long total = 0;
    int burning = 0, last = 0;
    for (auto [at, change] : points) {
        long long ways = (choose(n, k) - choose(n - burning, k) - burning * choose(n - burning, k - 1)) % MOD;
        ways = (ways + MOD) % MOD;
        total = (total + (long long)(at - last) * ways) % MOD;  // viz: point
        burning += change;
        last = at;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    cout << totalBright(k, l, r) << '\n';
    return 0;
}
