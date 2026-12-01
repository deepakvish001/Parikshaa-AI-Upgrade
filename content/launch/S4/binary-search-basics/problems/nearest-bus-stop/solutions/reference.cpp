#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    string out;
    for (int k = 0; k < q; k++) {
        long long p;
        cin >> p;
        // lowerBound with the course template: i = the first index with a[i] >= p, or n if none.
        // The range still to check is [lo, hi]; i is the best answer found so far.
        int lo = 0, hi = n - 1, i = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // viz: probe
            if (a[mid] >= p) { i = mid; hi = mid - 1; }  // a candidate; a better one can only be left
            else lo = mid + 1;
        }
        // The nearest stop is a[i - 1] (the last stop left of p) or a[i] (the first stop at or right of p).
        // On a tie the left one wins, because its position is smaller.
        long long ans;
        if (i == n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
        else ans = a[i];
        out += to_string(ans);  // viz: pick
        out += '\n';
    }
    cout << out;
    return 0;
}
