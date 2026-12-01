#include <bits/stdc++.h>
using namespace std;

// Bug: uses the find-a-value search and stops at the first B it happens to look at. That B is a bad batch, but not
// always the first bad batch: there may be more B batches to its left.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        int lo = 0, hi = n - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] == 'B') {
                ans = mid;
                break;
            }
            lo = mid + 1;
        }
        cout << (ans >= 0 ? ans + 1 : -1) << '\n';
    }
    return 0;
}
