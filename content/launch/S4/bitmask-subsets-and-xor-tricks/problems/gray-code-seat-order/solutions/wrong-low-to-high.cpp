#include <bits/stdc++.h>
using namespace std;

// Wrong: undoes the Gray step from the low end, so bit b of the seat becomes the XOR of the
// bits 0..b of the code. The real rule XORs the bits b..n-1, from the top.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    string out;
    while (q--) {
        string kind;
        unsigned long long val, ans = 0;
        cin >> kind >> val;
        if (kind == "pos") {
            ans = val ^ (val >> 1);
        } else {
            unsigned long long cur = 0;
            for (int b = 0; b < n; b++) {
                cur ^= (val >> b) & 1ULL;
                ans |= cur << b;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
