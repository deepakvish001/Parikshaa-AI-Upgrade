#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> d(n), r(n);   // change i starts on day d[i] with the rate r[i]; days are strictly increasing
    for (int i = 0; i < n; i++) {
        cin >> d[i];
        cin >> r[i];   // viz: load
    }
    string out;
    while (q--) {
        int t;
        cin >> t;
        // last true: the last change whose day is <= t (idx = -1 if t is before every change)
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (d[mid] <= t) {
                idx = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        int ans = idx >= 0 ? r[idx] : -1;
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
