#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long x;  // x < 2^63 fits in a signed 64-bit long long
        cin >> x;
        // clzll counts the zeros above the top 1 in 64 bits; clzll(0) is undefined, so 0 needs 0 bits.
        int w = x == 0 ? 0 : 64 - __builtin_clzll((unsigned long long)x);  // viz: width
        int h = w - 1;  // viz: high
        out += to_string(h) + " " + to_string(w) + "\n";
    }
    cout << out;
    return 0;
}
