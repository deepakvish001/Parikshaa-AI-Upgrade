#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> a(n);   // the names of the sorted book; strings compare in dictionary order
    for (auto &s : a) cin >> s;
    string out;
    while (q--) {
        string x, y;
        cin >> x >> y;
        // first true: the first line whose name is >= x (n if there is none)
        int lo = 0, hi = n - 1, f = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) {
                f = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        // last true: the last line whose name is <= y (-1 if there is none)
        lo = 0, hi = n - 1;
        int l = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= y) {
                l = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        bool hasX = f < n && a[f] == x;   // viz: bounds
        bool hasY = l >= 0 && a[l] == y;
        int ans = (hasX && hasY) ? l - f + 1 : 0;
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
