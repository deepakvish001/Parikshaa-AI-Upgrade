#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x;  // below 2^63, so it fits in a signed 64-bit value
    int q;
    cin >> x >> q;
    string out;
    for (int t = 0; t < q; t++) {
        string op;
        int i;
        cin >> op >> i;
        long long mask = 1LL << i;  // 1LL: a 64-bit 1, so i up to 62 is safe
        if (op == "set") {
            x = x | mask;  // viz: set
        } else if (op == "clear") {
            x = x & ~mask;  // viz: clear
        } else {
            x = x ^ mask;  // viz: flip
        }
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
