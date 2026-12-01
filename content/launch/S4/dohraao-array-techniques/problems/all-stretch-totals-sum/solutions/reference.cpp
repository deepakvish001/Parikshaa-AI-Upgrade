#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    // Day i (0-based) is inside every stretch l..r with l <= i <= r: (i + 1) choices for l and
    // (n - i) choices for r, so it adds a[i] * (i + 1) * (n - i) to the grand total.
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long k = (long long)(i + 1) * (n - i) % MOD;  // viz: count
        // In C++ a negative a[i] % MOD is negative: add MOD to bring it into 0..MOD - 1.
        long long v = (a[i] % MOD + MOD) % MOD;
        total = (total + v * k) % MOD;  // viz: add
    }
    cout << total << "\n";
    return 0;
}
