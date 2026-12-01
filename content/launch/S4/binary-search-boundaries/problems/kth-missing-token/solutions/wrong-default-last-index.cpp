#include <bits/stdc++.h>
using namespace std;

// Bug: starts the first-true answer at n - 1 (the last index) instead of n. When even the last
// used number has fewer than k free numbers before it, the answer is after the whole list, but
// this prints k + n - 1, 1 too small.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    while (q--) {
        long long k;
        cin >> k;
        int lo = 0, hi = n - 1, ans = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] - mid - 1 >= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(k + ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
