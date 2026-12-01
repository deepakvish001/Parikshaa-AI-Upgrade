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
        // lowerBound: the first index i with a[i] >= p, or n when every stop is left of p.
        // Invariant: every index before lo is < p, every index from hi on is >= p.
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;  // viz: probe
            if (a[mid] < p) lo = mid + 1;
            else hi = mid;
        }
        int i = lo;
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
