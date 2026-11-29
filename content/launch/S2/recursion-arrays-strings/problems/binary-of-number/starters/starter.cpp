#include <bits/stdc++.h>
using namespace std;

// Add the binary digits of n to bits, as '0' / '1' characters, using recursion.
// First the bits of n / 2 (only if n >= 2), then the last bit n % 2: add it AFTER the call.
// 0 must give "0".
void toBinary(long long n, string& bits) {
    // TODO: your code here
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
        out += bits + "\n";
    }
    cout << out;
    return 0;
}
