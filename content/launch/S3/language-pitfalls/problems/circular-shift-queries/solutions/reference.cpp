#include <bits/stdc++.h>
using namespace std;

// The values never move. off is how far the ticker has scrolled right, always in 0..n-1, so it
// never grows: each k is reduced with % n before it is added. In C++ % keeps the sign of the
// left side (-7 % 5 is -2), so a negative result gets + n.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> b(n);
    for (auto& x : b) cin >> x;
    long long off = 0;
    string out;
    for (int qi = 0; qi < q; qi++) {
        int t;
        cin >> t;
        if (t == 1) {
            long long k;
            cin >> k;
            off = ((off + k % n) % n + n) % n;                                 // viz: scroll
        } else if (t == 2) {
            long long p, v;
            cin >> p >> v;
            long long idx = (p - 1 - off + n) % n;   // p - 1 and off are both in 0..n-1
            b[idx] = v;                                                        // viz: update
        } else {
            long long p;
            cin >> p;
            long long idx = (p - 1 - off + n) % n;
            out += to_string(b[idx]);                                          // viz: ask
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
