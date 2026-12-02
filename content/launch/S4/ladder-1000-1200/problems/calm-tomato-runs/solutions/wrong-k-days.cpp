#include <bits/stdc++.h>
using namespace std;

// Mistake: treats a run as k days (k - 1 nights) instead of k + 1 days (k nights). The window
// over the nights is 1 night too short, so a run whose crash sits on its last night still looks
// calm. On 20 12 5 8 9 3 with k = 2 it prints 3 instead of 1.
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
        int w = k - 1;  // nights in a run of k days
        long long ans = 0;
        if (w == 0) {
            ans = n;  // every single day is a "run"
        } else {
            int cnt = 0;
            for (int j = 0; j < n - 1; j++) {
                if (a[j] >= 2 * a[j + 1]) cnt++;
                if (j >= w && a[j - w] >= 2 * a[j - w + 1]) cnt--;
                if (j >= w - 1 && cnt == 0) ans++;
            }
        }
        cout << ans << "\n";
    }
    return 0;
}
