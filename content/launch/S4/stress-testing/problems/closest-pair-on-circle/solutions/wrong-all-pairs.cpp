#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: checks every pair of lamps, n * (n - 1) / 2 pairs, about 5 * 10^9 for
// 10^5 lamps and 2 * 10^10 for 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    long long ans = L;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            long long d = p[i] > p[j] ? p[i] - p[j] : p[j] - p[i];
            if (d < ans) ans = d;
            if (L - d < ans) ans = L - d;
        }
    }
    cout << ans << '\n';
    return 0;
}
