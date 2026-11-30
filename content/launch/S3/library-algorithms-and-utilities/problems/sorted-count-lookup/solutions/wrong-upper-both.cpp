#include <bits/stdc++.h>
using namespace std;

// Bug: upper_bound is used for BOTH ends of the block. Both calls return the same
// iterator (the first value > x), so the difference is always 0: in the first sample
// 450 appears 3 times, but this prints 0. The start of the block needs lower_bound.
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
        auto first = upper_bound(a.begin(), a.end(), x);
        auto last = upper_bound(a.begin(), a.end(), x);
        out += to_string(last - first) + '\n';
    }
    cout << out;
    return 0;
}
