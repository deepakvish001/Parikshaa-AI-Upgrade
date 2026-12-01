#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);  // already sorted
    for (auto& v : a) cin >> v;
    // Best so far: difference bd, sum bs, and the pair bx <= by. bd starts above any real difference.
    long long bd = 4000000000LL, bs = 0, bx = 0, by = 0;
    int l = 0, r = n - 1;
    while (l < r) {
        long long s = a[l] + a[r];  // viz: try
        long long d = llabs(s - t);
        // Smaller difference wins; on a tie the smaller sum, then the smaller first weight.
        if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
            bd = d; bs = s; bx = a[l]; by = a[r];  // viz: better
        }
        if (s < t) l++;  // too light: only a heavier left sack can help
        else r--;        // too heavy (or exact): only a lighter right sack can help
    }
    cout << bd << " " << bx << " " << by << "\n";
    return 0;
}
