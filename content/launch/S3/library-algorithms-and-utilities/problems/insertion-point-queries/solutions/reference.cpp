#include <bits/stdc++.h>
using namespace std;

// lower_bound(x) is the first score >= x: its index is the insertion point before every copy
// of x, and it is end() (index n) when every score is below x. x is present exactly when that
// position exists and holds x. binary_search(x) would say present or not, but gives no index.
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
        auto it = lower_bound(a.begin(), a.end(), x);
        int p = int(it - a.begin());
        if (it != a.end() && *it == x) {
            out += to_string(p) + " YES\n";                                    // viz: hit
        } else {
            out += to_string(p) + " NO\n";                                     // viz: miss
        }
    }
    cout << out;
    return 0;
}
