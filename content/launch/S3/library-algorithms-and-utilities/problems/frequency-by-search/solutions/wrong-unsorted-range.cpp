#include <bits/stdc++.h>
using namespace std;

// Bug: forgets to sort. equal_range is a binary search and assumes the range is sorted; on
// the ledger in input order it jumps past copies or stops in the wrong place, so the counts
// are wrong (and often 0 for amounts that are there).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    auto countOf = [&](int v) {
        auto [lo, hi] = equal_range(a.begin(), a.end(), v);
        return (int)(hi - lo);
    };
    string out;
    for (int j = 0; j < q; j++) {
        int x, y;
        cin >> x >> y;
        int cx = countOf(x), cy = countOf(y);
        out += to_string(cx + cy) + (cx > cy ? " YES\n" : " NO\n");
    }
    cout << out;
    return 0;
}
