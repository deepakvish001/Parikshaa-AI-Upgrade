#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Places are 1-based: a[1..n], a[0] is unused.
    vector<int> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // Before the gap every place holds its own number, a[i] = i. From the gap on, every number
    // is shifted by 1, a[i] = i + 1. Find the first place with a[i] != i in [lo, hi].
    // If no place is shifted, the missing number is n + 1, so ans starts there.
    int lo = 1, hi = n;
    int ans = n + 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;  // viz: mid
        if (a[mid] != mid) {
            ans = mid;
            hi = mid - 1;  // viz: shifted
        } else {
            lo = mid + 1;  // viz: inplace
        }
    }
    // The first shifted place is ans, so the number ans is the one that is not in the list.
    cout << ans << "\n";  // viz: found
    return 0;
}
