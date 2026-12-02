#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

// Correct but too slow: squares the side k times, 1 multiply per round. With k up to
// 10^18 that is up to 10^18 steps for a single query.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x, k;
        cin >> x >> k;
        long long v = x % MOD;
        for (long long step = 0; step < k; step++) v = v * v % MOD;
        out += to_string(v);
        out += '\n';
    }
    cout << out;
    return 0;
}
