#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// Return b^e % MOD for 0 <= b < MOD, using recursion (no loop).
// Base case: e == 0. Recursive case: b * powMod(b, e - 1) % MOD.
long long powMod(long long b, int e) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long b;
        int e;
        cin >> b >> e;
        // TODO: b can be negative. Map it into 0 .. MOD - 1 here, before the call.
        out += to_string(powMod(b, e));
        out += '\n';
    }
    cout << out;
    return 0;
}
