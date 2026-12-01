#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long x;  // x < 2^63, so it fits in a signed 64-bit long long, and -x does not overflow
        cin >> x;
        // -x is ~x + 1: the lowest 1 of x stays 1, every bit above it flips, so the AND keeps only that 1.
        long long low = x & -x;  // viz: low
        // ctzll counts the zeros below the lowest 1 of a 64-bit value; plain ctz takes only 32 bits.
        int i = __builtin_ctzll(x);  // viz: index
        out += to_string(low) + " " + to_string(i) + "\n";
    }
    cout << out;
    return 0;
}
