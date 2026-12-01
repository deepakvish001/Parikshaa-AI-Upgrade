#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s, t;
    cin >> n >> q >> s >> t;
    string ans;
    ans.reserve(q);
    for (char c : t) {
        // Rack labels are sorted, so "s[i] comes after c" is false, ..., false, true, ..., true.
        // Find the first index where it is true in the closed range [lo, hi];
        // idx = -1 means "no label comes after c".
        int lo = 0, hi = n - 1;
        int idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (s[mid] > c) {
                idx = mid;
                hi = mid - 1;  // viz: left
            } else {
                lo = mid + 1;  // viz: right
            }
        }
        // No label after c: wrap round to the first rack.
        char got = idx != -1 ? s[idx] : s[0];  // viz: answer
        ans += got;
    }
    cout << ans << "\n";
    return 0;
}
