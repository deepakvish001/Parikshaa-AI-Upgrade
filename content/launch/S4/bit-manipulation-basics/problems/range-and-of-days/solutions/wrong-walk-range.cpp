#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: ANDs l, l + 1, ..., r one by one and stops early only when the AND is 0.
// A range like [2^59, 2^59 + 2^58] keeps the AND at 2^59 and needs 2^58 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        long long acc = l;
        for (long long x = l + 1; x <= r && acc != 0; x++) acc &= x;
        out += to_string(acc);
        out += '\n';
    }
    cout << out;
    return 0;
}
