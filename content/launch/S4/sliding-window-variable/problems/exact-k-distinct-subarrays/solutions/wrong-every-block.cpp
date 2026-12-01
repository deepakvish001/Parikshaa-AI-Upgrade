#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: starts a new set at every left end and walks right until the block has
// more than k visitors. When k is close to the number of different ids, every walk reaches the
// end of the log: about n^2 / 2 = 2 * 10^10 set steps for 2 * 10^5 entries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long ans = 0;
    for (int l = 0; l < n; l++) {
        unordered_set<int> seen;
        for (int r = l; r < n; r++) {
            seen.insert(a[r]);
            if ((int)seen.size() > k) break;
            if ((int)seen.size() == k) ans++;
        }
    }
    cout << ans << '\n';
    return 0;
}
