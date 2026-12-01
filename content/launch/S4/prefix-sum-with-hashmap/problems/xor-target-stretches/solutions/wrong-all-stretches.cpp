#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every stretch l..r with a running XOR. That is n(n + 1) / 2 stretches,
// about 2 * 10^10 for 2 * 10^5 bulbs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        long long cur = 0;
        for (int r = l; r < n; r++) {
            cur ^= a[r];
            if (cur == x) ans++;
        }
    }
    cout << ans << "\n";
    return 0;
}
