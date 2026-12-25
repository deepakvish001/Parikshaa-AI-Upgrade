#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Loan i is open on days l[i]..r[i]. Return the sum modulo 1000000007.
long long totalStretches(int n, int k, vector<int> l, vector<int> r) {
    vector<long long> fact(n + 1, 1), inv(n + 1, 1), rec(n + 1, 1);
    for (int i = 2; i <= n; i++) {
        rec[i] = MOD - (MOD / i) * rec[MOD % i] % MOD;
        fact[i] = fact[i - 1] * i % MOD;
        inv[i] = inv[i - 1] * rec[i] % MOD;
    }
    fact[1] = 1;
    auto choose = [&](int m) -> long long {
        return m >= k ? fact[m] * inv[k] % MOD * inv[m - k] % MOD : 0;
    };
    sort(l.begin(), l.end());
    sort(r.begin(), r.end());
    long long total = 0;
    int gone = 0;
    for (int i = 0, j = 0; i < n; i = j) {
        int day = l[i];
        while (j < n && l[j] == day) j++;
        while (gone < n && r[gone] < day - 1) gone++;
        int before = i - gone;  // viz: cover
        total = (total + choose(n - before) - choose(n - before - (j - i)) + MOD) % MOD;  // viz: add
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
    cout << totalStretches(n, k, l, r) << '\n';
    return 0;
}
