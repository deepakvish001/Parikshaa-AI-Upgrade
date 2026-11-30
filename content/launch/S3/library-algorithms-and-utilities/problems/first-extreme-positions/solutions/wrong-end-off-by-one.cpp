#include <bits/stdc++.h>
using namespace std;

// Bug: the end iterator is a.begin() + r - 1, which points AT day r instead of 1 past it, so
// day r is never looked at.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        auto [lo, hi] = minmax_element(a.begin() + l - 1, a.begin() + r - 1);
        out += to_string(lo - a.begin() + 1) + ' ' + to_string(hi - a.begin() + 1) + '\n';
    }
    cout << out;
    return 0;
}
