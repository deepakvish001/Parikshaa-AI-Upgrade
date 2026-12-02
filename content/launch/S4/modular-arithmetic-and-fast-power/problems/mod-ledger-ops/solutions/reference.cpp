#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    long long v = 0;  // the true value mod MOD, always in 0..MOD - 1
    string out;
    for (int i = 0; i < q; i++) {
        string op;
        long long x;  // up to 10^18, fits in long long (limit about 9.2 * 10^18)
        cin >> op >> x;
        long long r = x % MOD;  // reduce x first: now 0 <= r < MOD
        if (op == "+") {
            v = (v + r) % MOD;  // viz: add
        } else if (op == "-") {
            v = (v - r + MOD) % MOD;  // viz: sub
        } else {
            v = v * r % MOD;  // viz: mul
        }
        out += to_string(v);
        out += '\n';
    }
    cout << out;
    return 0;
}
