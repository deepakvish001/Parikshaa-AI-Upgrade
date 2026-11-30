#include <bits/stdc++.h>
using namespace std;

// Bug: uses lower_bound for both ends. lower_bound(r) is the first amount >= r, so every
// amount equal to r is left out of the count.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> vals(n);
    for (int &v : vals) cin >> v;
    sort(vals.begin(), vals.end());
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        auto lo = lower_bound(vals.begin(), vals.end(), l);
        auto hi = lower_bound(vals.begin(), vals.end(), r);
        out += to_string(hi - lo) + '\n';
    }
    cout << out;
    return 0;
}
