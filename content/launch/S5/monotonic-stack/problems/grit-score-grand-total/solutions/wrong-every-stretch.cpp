#include <bits/stdc++.h>
using namespace std;

// Every stretch l..r with a running minimum and sum: correct, but about 5 * 10^9 stretches for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007LL;
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    long long total = 0;
    for (int l = 0; l < n; l++) {
        long long low = a[l], s = 0;
        for (int r = l; r < n; r++) {
            low = min(low, (long long)a[r]);
            s = (s + a[r]) % MOD;
            total = (total + low * s) % MOD;
        }
    }
    cout << total << '\n';
    return 0;
}
