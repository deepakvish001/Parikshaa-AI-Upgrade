#include <bits/stdc++.h>
using namespace std;

// Fixes the sign with ((x % n) + n) % n, but adds every k to off without reducing it.
// 10 scrolls of 10^18 sum to 10^19, past the long long limit 9223372036854775807: off
// overflows (undefined behaviour; in practice it wraps by 2^64), and 2^64 is not a multiple of n.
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
            off += k;
        } else if (t == 2) {
            long long p, v;
            cin >> p >> v;
            b[((p - 1 - off) % n + n) % n] = v;
        } else {
            long long p;
            cin >> p;
            out += to_string(b[((p - 1 - off) % n + n) % n]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
