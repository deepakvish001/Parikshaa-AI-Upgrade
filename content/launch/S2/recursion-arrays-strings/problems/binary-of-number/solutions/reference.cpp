#include <bits/stdc++.h>
using namespace std;

void toBinary(long long n, string& bits) {
    // Recursive case first: the bits of n / 2 come before the last bit.
    if (n >= 2) {
        toBinary(n / 2, bits);
    }
    // Print after the call: the deepest call (the first bit) adds its digit first.
    int bit = n % 2;
    bits += char('0' + bit);  // viz: bit
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        string bits;
        toBinary(n, bits);
        out += bits + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
