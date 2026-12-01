#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    // piv = index of the smallest number: the first i with a[i] <= a[n - 1] (true at i = n - 1).
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= a[n - 1]) hi = mid;
        else lo = mid + 1;
    }
    int piv = lo;   // viz: pivot
    string out;
    while (q--) {
        long long x;
        cin >> x;
        // Sorted place s is sheet index (s + piv) % n. Find the first place s with value >= x.
        lo = 0, hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int idx = (mid + piv) % n;
            if (a[idx] >= x) {   // viz: probe
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        int ans = -1;
        if (lo < n && a[(lo + piv) % n] == x) ans = (lo + piv) % n + 1;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
