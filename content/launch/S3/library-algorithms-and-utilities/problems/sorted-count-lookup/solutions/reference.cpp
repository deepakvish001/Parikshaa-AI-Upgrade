#include <bits/stdc++.h>
using namespace std;

// The prices are already sorted, so every copy of x sits in one block.
// equal_range(x) returns 2 iterators: lower_bound (the first value >= x) and
// upper_bound (the first value > x). Their distance is the count. Both are O(log n).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        int x;
        cin >> x;
        auto range = equal_range(a.begin(), a.end(), x);
        int cnt = int(range.second - range.first);
        if (cnt > 0) {
            out += to_string(cnt) + '\n';                                      // viz: found
        } else {
            out += "0\n";                                                      // viz: missing
        }
    }
    cout << out;
    return 0;
}
