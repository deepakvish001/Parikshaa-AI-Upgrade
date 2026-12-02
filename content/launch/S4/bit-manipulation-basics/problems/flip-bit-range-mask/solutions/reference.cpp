#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        unsigned long long x;
        int l, r;
        cin >> x >> l >> r;
        // r - l + 1 can be 63, and 1LL << 63 overflows a signed long long, so the mask is unsigned: 1ULL.
        unsigned long long ones = (1ULL << (r - l + 1)) - 1;  // viz: ones
        unsigned long long mask = ones << l;  // viz: mask
        // XOR with 1 flips a bit, XOR with 0 keeps it. The result stays below 2^63.
        unsigned long long y = x ^ mask;  // viz: flip
        out += to_string(y) + "\n";
    }
    cout << out;
    return 0;
}
