#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);   // pole heights in road order, poles 1..n at indexes 0..n-1
    for (auto &v : a) cin >> v;
    // pm[i] = the tallest of poles 1..i+1. It never goes down, so "pm[i] >= h" is a first-true test.
    vector<int> pm(n);
    int best = 0;
    for (int i = 0; i < n; i++) {
        best = max(best, a[i]);
        pm[i] = best;   // viz: build
    }
    string out;
    while (q--) {
        int h;
        cin >> h;
        // first true: the first index whose prefix maximum is >= h; ans stays -1 if there is none
        int lo = 0, hi = n - 1, ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (pm[mid] >= h) {
                ans = mid + 1;   // pole numbers are 1-based
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
