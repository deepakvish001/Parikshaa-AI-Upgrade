#include <bits/stdc++.h>
using namespace std;

// Mistake: writes x & (x - 1) == 0 without brackets. In C++ == binds tighter than &, so this
// is x & ((x - 1) == 0), which is 1 only for x = 1. Every other power of two, such as 8 or
// 64, is treated as "not a power" and gets the next power printed instead of YES.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int t = 0; t < q; t++) {
        long long x;
        cin >> x;
        if (x & (x - 1) == 0) {
            out += "YES\n";
        } else {
            long long p = 1;
            while (p <= x) p <<= 1;
            out += to_string(p);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
