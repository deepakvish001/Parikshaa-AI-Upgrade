#include <bits/stdc++.h>
using namespace std;

// Wrong: tests d[mid] < t instead of d[mid] <= t, so on the very day of a change it still prints the
// old rate (or -1 on the day of the first change).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> d(n), r(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> r[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (d[mid] < t) {
                idx = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(idx >= 0 ? r[idx] : -1);
        out += '\n';
    }
    cout << out;
    return 0;
}
