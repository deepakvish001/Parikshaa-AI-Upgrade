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
    int lo = 0, hi = n - 1, ans = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    int piv = ans;   // viz: pivot
    string out;
    while (q--) {
        long long x;
        cin >> x;
        // Sorted place s is sheet index (s + piv) % n: the plain search template over s = 0..n - 1.
        lo = 0, hi = n - 1;
        int pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int idx = (mid + piv) % n;
            if (a[idx] == x) {   // viz: probe
                pos = idx + 1;
                break;
            }
            if (a[idx] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += to_string(pos);
        out += '\n';
    }
    cout << out;
    return 0;
}
