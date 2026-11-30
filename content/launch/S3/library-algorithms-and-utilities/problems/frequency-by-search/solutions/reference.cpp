#include <bits/stdc++.h>
using namespace std;

// Sort once. In a sorted vector all copies of x stand in 1 block, and equal_range(x) returns
// that block as [first, second): its length is the count. 2 binary searches per value.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    sort(a.begin(), a.end());                                                  // viz: sort
    auto countOf = [&](int v) {
        auto [lo, hi] = equal_range(a.begin(), a.end(), v);
        return (int)(hi - lo);
    };
    string out;
    for (int j = 0; j < q; j++) {
        int x, y;
        cin >> x >> y;
        int cx = countOf(x), cy = countOf(y);
        out += to_string(cx + cy) + (cx > cy ? " YES\n" : " NO\n");            // viz: ask
    }
    cout << out;
    return 0;
}
