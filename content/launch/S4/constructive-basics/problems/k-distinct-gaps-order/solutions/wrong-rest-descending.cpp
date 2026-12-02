#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> p;
        int lo = 1, hi = k + 1;
        while (lo <= hi) {
            p.push_back(lo++);
            if (lo <= hi) p.push_back(hi--);
        }
        // BUG: the leftover tiles go from n down to k+2; the first hop, from the
        // middle of the zig-zag up to n, is usually a new length
        for (int v = n; v >= k + 2; v--) p.push_back(v);
        for (int i = 0; i < n; i++) {
            out += to_string(p[i]);
            out += (i + 1 < n ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
