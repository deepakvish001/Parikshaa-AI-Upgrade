#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> s(n), d(n);   // booking i holds minutes s[i] .. s[i] + d[i] - 1, starts increasing
    for (int i = 0; i < n; i++) cin >> s[i] >> d[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        // last true of "s[i] <= t": the last booking that has started by minute t
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;   // viz: probe
            if (s[mid] <= t) {
                idx = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        int ans;
        if (idx >= 0 && t < s[idx] + d[idx]) ans = idx + 1;
        else ans = 0;
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
