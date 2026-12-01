#include <bits/stdc++.h>
using namespace std;

// Bug: tests a[mid] < x instead of a[mid] <= x, so a player whose price equals the purse exactly is treated as too
// costly, and a cheaper player (or -1) is printed.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1, best = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < x) {
                best = a[mid];
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        cout << best << '\n';
    }
    return 0;
}
