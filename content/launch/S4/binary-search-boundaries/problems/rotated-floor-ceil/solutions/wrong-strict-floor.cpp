#include <bits/stdc++.h>
using namespace std;

// Bug: the floor search uses a[mid] < x instead of a[mid] <= x, and the ceil search a[mid] > x instead of
// a[mid] >= x. When a chain weighs exactly x, the answer should be "x x", but this prints the neighbours.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    int lo = 0, hi = n - 1, ans = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    int piv = ans;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        if (piv > 0 && a[0] < x) { lo = 0; hi = piv - 1; }
        else { lo = piv; hi = n - 1; }
        int f = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < x) { f = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        if (x < a[n - 1]) { lo = piv; hi = n - 1; }
        else { lo = 0; hi = piv - 1; }
        int c = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] > x) { c = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        out += to_string(f >= 0 ? a[f] : -1) + " " + to_string(c >= 0 ? a[c] : -1) + "\n";
    }
    cout << out;
    return 0;
}
