#include <bits/stdc++.h>
using namespace std;

// Keeps off correctly in 0..n-1, but maps the panel the wrong way: after a scroll right by off,
// panel p shows the value stored at p - 1 - off, not at p - 1 + off.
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
            off = ((off + k % n) % n + n) % n;
        } else if (t == 2) {
            long long p, v;
            cin >> p >> v;
            b[(p - 1 + off) % n] = v;
        } else {
            long long p;
            cin >> p;
            out += to_string(b[(p - 1 + off) % n]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
