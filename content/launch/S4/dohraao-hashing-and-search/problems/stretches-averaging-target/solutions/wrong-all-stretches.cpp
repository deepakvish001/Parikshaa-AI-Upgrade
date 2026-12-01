#include <bits/stdc++.h>
using namespace std;

// Slow idea: try every stretch with a running total. Correct, but about n^2 / 2 = 2 * 10^10 stretches
// when n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        long long s = 0;
        for (int r = l; r < n; r++) {
            s += a[r] - k;
            if (s == 0) ans++;
        }
    }
    cout << ans << '\n';
    return 0;
}
