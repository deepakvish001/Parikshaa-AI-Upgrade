#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every start l and every end r with a running total, O(n^2).
// For n = 2 * 10^5 that is about 2 * 10^10 additions and remainders.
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
        long long total = 0;
        for (int r = l; r < n; r++) {
            total += a[r];
            if (total % k == 0) ans++;
        }
    }
    cout << ans << "\n";
    return 0;
}
