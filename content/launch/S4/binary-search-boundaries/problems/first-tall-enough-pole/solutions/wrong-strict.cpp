#include <bits/stdc++.h>
using namespace std;

// Wrong: tests pm[mid] > h instead of pm[mid] >= h, so a pole exactly h tall does not count, and
// the answer moves to the first pole that is strictly taller (or -1).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), pm(n);
    for (auto &v : a) cin >> v;
    int best = 0;
    for (int i = 0; i < n; i++) {
        best = max(best, a[i]);
        pm[i] = best;
    }
    string out;
    while (q--) {
        int h;
        cin >> h;
        int lo = 0, hi = n - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (pm[mid] > h) {
                ans = mid + 1;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
