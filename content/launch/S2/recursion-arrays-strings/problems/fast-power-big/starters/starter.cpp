#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353LL;

int frames = 0;

// Return b^e % MOD by fast power: half = fastPow(b, e / 2) ONCE, square it, times b if e is odd.
// Take % MOD after every product. Base case: e == 0 returns 1.
// Add 1 to frames in every call (the e == 0 call too).
long long fastPow(long long b, long long e) {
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
        long long b, e;
        cin >> b >> e;
        b %= MOD;
        frames = 0;
        long long value = fastPow(b, e);
        out += to_string(value) + " " + to_string(frames) + "\n";
    }
    cout << out;
    return 0;
}
