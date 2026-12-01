#include <bits/stdc++.h>
using namespace std;

// Bug: picks the run with "x >= a[0] means run 1" but forgets the list that is not turned at
// all. Then t = 0, run 1 is empty, and every price >= a[0] (that is, every listed price) says NO.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int t = 0;
    for (int i = 1; i < n; i++) {
        if (a[i - 1] > a[i]) {
            t = i;
            break;
        }
    }
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int lo, hi;
        if (x >= a[0]) {
            lo = 0;
            hi = t - 1;
        } else {
            lo = t;
            hi = n - 1;
        }
        bool found = false;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == x) {
                found = true;
                break;
            }
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += found ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
