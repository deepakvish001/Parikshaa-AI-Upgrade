#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long a, b;  // both < 2^63, so a signed 64-bit long long holds them
        cin >> a >> b;
        // A bit of a ^ b is 1 exactly where a and b differ.
        long long x = a ^ b;  // viz: xor
        // popcountll counts all 64 bits; plain popcount would cut x to 32 bits.
        int d = __builtin_popcountll(x);  // viz: count
        // ctzll(0) is undefined, so the equal case is handled first.
        int j = x == 0 ? -1 : __builtin_ctzll(x);  // viz: low
        out += to_string(d) + " " + to_string(j) + "\n";
    }
    cout << out;
    return 0;
}
