#include <bits/stdc++.h>
using namespace std;

// Mistake: skips the walk and binary searches every row with lower_bound. It finds the right row
// (the first one holding x), but lower_bound gives the LEFTMOST x of that row, while the walk from
// the top-right corner stops at the RIGHTMOST one. On a row with repeated numbers the cell differs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<long long>> a(n, vector<long long>(m));
    for (auto& row : a)
        for (auto& v : row) cin >> v;
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        string ans = "NOT FOUND";
        for (int i = 0; i < n; i++) {
            auto it = lower_bound(a[i].begin(), a[i].end(), x);
            if (it != a[i].end() && *it == x) {
                ans = to_string(i + 1) + " " + to_string((int)(it - a[i].begin()) + 1);
                break;
            }
        }
        out += ans + "\n";
    }
    cout << out;
    return 0;
}
