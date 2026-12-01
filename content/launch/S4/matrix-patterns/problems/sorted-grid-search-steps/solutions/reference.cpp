#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    // n * m <= 10^5, so one flat vector: cell (r, c) is a[r * m + c], 0-based.
    vector<long long> a((size_t)n * m);
    for (auto& v : a) cin >> v;
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        int r = 0, c = m - 1;  // viz: start
        long long v;
        while (r < n && c >= 0) {
            v = a[(size_t)r * m + c];
            if (v == x) break;
            if (v > x) {
                c--;  // viz: left
            } else {
                r++;  // viz: down
            }
        }
        if (r < n && c >= 0) {
            out += to_string(r + 1) + " " + to_string(c + 1) + "\n";  // viz: found
        } else {
            out += "NOT FOUND\n";  // viz: missing
        }
    }
    cout << out;
    return 0;
}
