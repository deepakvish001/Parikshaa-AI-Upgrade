#include <bits/stdc++.h>
using namespace std;

// Bug: forgets to sort. lower_bound and upper_bound assume a sorted range; on the amounts in
// input order their binary search jumps to the wrong places and the count is wrong.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> vals(n);
    for (int &v : vals) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        auto lo = lower_bound(vals.begin(), vals.end(), l);
        auto hi = upper_bound(vals.begin(), vals.end(), r);
        out += to_string(hi - lo) + '\n';
    }
    cout << out;
    return 0;
}
