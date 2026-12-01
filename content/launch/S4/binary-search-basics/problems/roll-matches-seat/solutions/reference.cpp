#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Seats are 1-based: a[1..n], a[0] is unused.
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // The cards rise by at least 1 per seat, so a[i] - i never goes down.
    // Find the first seat with a[i] - i >= 0 in the closed range [lo, hi];
    // ans = -1 until such a seat is seen.
    int lo = 1, hi = n;
    int ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;  // viz: mid
        if (a[mid] - mid >= 0) {
            ans = mid;
            hi = mid - 1;  // viz: left
        } else {
            lo = mid + 1;  // viz: right
        }
    }
    // Seat ans is the first with a[ans] >= ans. It is a match only if the card is exactly ans.
    ans = (ans != -1 && a[ans] == ans) ? ans : -1;  // viz: check
    cout << ans << "\n";
    return 0;
}
