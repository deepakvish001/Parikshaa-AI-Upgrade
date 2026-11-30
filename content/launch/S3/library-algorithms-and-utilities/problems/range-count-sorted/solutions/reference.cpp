#include <bits/stdc++.h>
using namespace std;

// Sort once. Then the amounts in [l, r] form 1 block: it starts at lower_bound(l), the first
// amount >= l, and ends just before upper_bound(r), the first amount > r. Their difference is
// the count. Every amount fits in int (|v| <= 2 * 10^9 < 2147483647).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> vals(n);
    for (int &v : vals) cin >> v;
    sort(vals.begin(), vals.end());                                            // viz: sorted
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        auto lo = lower_bound(vals.begin(), vals.end(), l);
        auto hi = upper_bound(vals.begin(), vals.end(), r);
        out += to_string(hi - lo) + '\n';                                      // viz: count
    }
    cout << out;
    return 0;
}
