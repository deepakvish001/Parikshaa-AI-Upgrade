#include <bits/stdc++.h>
using namespace std;

// Bug: finds the turn correctly, then picks the run to search with x > a[0] instead of x >= a[0]. When x is
// the very first number of a turned sheet, it searches the second run and never finds it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    int lo = 0, hi = n - 1, piv = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= a[n - 1]) { piv = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    string out;
    while (q--) {
        long long x;
        cin >> x;
        // the first run is a[0..piv-1], the second a[piv..n-1]
        if (piv > 0 && x > a[0]) lo = 0, hi = piv - 1;
        else lo = piv, hi = n - 1;
        int pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == x) { pos = mid + 1; break; }
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += to_string(pos);
        out += '\n';
    }
    cout << out;
    return 0;
}
