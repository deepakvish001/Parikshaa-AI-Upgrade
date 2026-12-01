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
        // zig-zag over the tiles 1..k+1: 1, k+1, 2, k, ... gives the hops k, k-1, ..., 1
        vector<int> p;
        p.reserve(n);
        int lo = 1, hi = k + 1;
        while (lo <= hi) {
            p.push_back(lo);   // viz: low
            lo++;
            if (lo <= hi) {
                p.push_back(hi);   // viz: high
                hi--;
            }
        }
        // the tiles k+2..n in order: every new hop is 1, which is already used
        for (int v = k + 2; v <= n; v++) {
            p.push_back(v);   // viz: rest
        }
        for (int i = 0; i < n; i++) {
            out += to_string(p[i]);
            out += (i + 1 < n ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
