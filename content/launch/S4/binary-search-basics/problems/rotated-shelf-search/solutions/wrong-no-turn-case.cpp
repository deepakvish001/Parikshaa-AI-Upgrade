#include <bits/stdc++.h>
using namespace std;

// Bug: finds the turn as "the first index with a[i] < a[0]", searching only up to n - 1. When the sheet is
// not turned at all, no such index exists, the search stops at n - 1, and every question is looked up in a
// wrongly shifted list.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[0]) hi = mid;
        else lo = mid + 1;
    }
    int piv = lo;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        lo = 0, hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[(mid + piv) % n] >= x) hi = mid;
            else lo = mid + 1;
        }
        int ans = -1;
        if (lo < n && a[(lo + piv) % n] == x) ans = (lo + piv) % n + 1;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
