#include <bits/stdc++.h>
using namespace std;

// Starts lo at 2 * 10^9 and hi at 0 and prints hi - lo with no check. When nobody is left
// (n = 1, or every time equal) the sentinels themselves are printed: 0 - 2000000000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto &x : a) cin >> x;
        int best = *min_element(a.begin(), a.end());
        int lo = 2000000000, hi = 0;
        for (int x : a) {
            if (x != best) {
                lo = min(lo, x);
                hi = max(hi, x);
            }
        }
        out += to_string(hi - lo) + "\n";
    }
    cout << out;
    return 0;
}
