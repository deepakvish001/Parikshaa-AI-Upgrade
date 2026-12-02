#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every start and every end with a running total.
// That is n * (n + 1) / 2 stretches, about 2 * 10^10 for 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int ans = 0;
    for (int l = 0; l < n; l++) {
        long long total = 0;
        for (int r = l; r < n; r++) {
            total += a[r];
            if (total <= S && r - l + 1 > ans) ans = r - l + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
