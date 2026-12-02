#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        // Night j is between day j and day j + 1 (0-based). It is a crash when a[j] >= 2 * a[j + 1].
        // A run of k + 1 days starting on day i covers the k nights i .. i + k - 1.
        int cnt = 0;  // crashes among the last k nights
        long long ans = 0;
        for (int j = 0; j < n - 1; j++) {
            if (a[j] >= 2 * a[j + 1]) {
                cnt++;  // viz: crash
            }
            if (j >= k && a[j - k] >= 2 * a[j - k + 1]) cnt--;  // night j - k leaves the run
            if (j >= k - 1) {
                // the run covers nights j - k + 1 .. j, days j - k + 1 .. j + 1
                if (cnt == 0) {  // viz: run
                    ans++;  // viz: calm
                }
            }
        }
        cout << ans << "\n";
    }
    return 0;
}
