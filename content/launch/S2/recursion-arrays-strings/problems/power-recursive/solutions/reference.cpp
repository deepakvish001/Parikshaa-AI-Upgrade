#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// b^e % MOD for 0 <= b < MOD, with one call per step of e.
long long powMod(long long b, int e) {
    // Base case: b^0 = 1.
    if (e == 0) {
        return 1;  // viz: base
    }
    // Leap of faith: powMod(b, e - 1) is b^(e - 1) % MOD. Multiply by b once more, then take %.
    // b and rest are below MOD, so b * rest < 1.0e18 fits in long long.
    long long rest = powMod(b, e - 1);  // viz: back
    return b * rest % MOD;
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
        // Map a negative b into 0 .. MOD - 1 first: in C++ -2 % MOD is -2, so add MOD.
        b = (b % MOD + MOD) % MOD;
        long long answer = powMod(b, e);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
