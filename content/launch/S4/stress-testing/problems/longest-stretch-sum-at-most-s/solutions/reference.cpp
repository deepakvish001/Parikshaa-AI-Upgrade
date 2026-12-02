#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // pre[i] = a[0] + ... + a[i - 1], the net units of the first i days
    // best[i] = max(pre[0], ..., pre[i]); it never goes down, so it can be binary searched
    vector<long long> pre(n + 1, 0), best(n + 1, 0);
    int ans = 0;
    for (int r = 1; r <= n; r++) {
        pre[r] = pre[r - 1] + a[r - 1];
        long long need = pre[r] - S;   // days l + 1 .. r are fine exactly when pre[l] >= need
        // closed binary search: smallest l in [0, r - 1] with best[l] >= need, or r if none
        int lo = 0, hi = r - 1, l = r;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (best[mid] >= need) {
                l = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int cand = r - l;   // the longest good stretch that ends on day r
        ans = max(ans, cand);   // viz: end-at-r
        best[r] = max(best[r - 1], pre[r]);
    }
    cout << ans << '\n';
    return 0;
}
