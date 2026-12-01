#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every asked day it walks the whole list of changes and remembers the
// last one on or before that day. That is O(n) per asked day, about 5 * 10^9 steps for 5 * 10^4 changes
// and 1.1 * 10^5 asked days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> d(n), r(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> r[i];
    string out;
    while (q--) {
        int t;
        cin >> t;
        int ans = -1;
        for (int i = 0; i < n; i++)
            if (d[i] <= t) ans = r[i];
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
