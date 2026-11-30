#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353LL;

int frames = 0;

long long fastPow(long long b, long long e) {
    // fastPow calls itself only once, so every call is one frame deeper: calls = depth.
    frames++;
    // Base case: b^0 = 1. This is a frame too.
    if (e == 0) {
        return 1;  // viz: base
    }
    // Leap of faith: half = b^(e / 2) % MOD. Call ONCE, then square.
    long long half = fastPow(b, e / 2);
    long long result = half * half % MOD;  // half < MOD, so half * half < 10^18 fits
    // e odd: e = 2 * (e / 2) + 1, so one more b.
    if (e % 2 == 1) {
        result = result * b % MOD;
    }
    return result;  // viz: back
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
        out += to_string(value) + " " + to_string(frames) + "\n";  // viz: print
    }
    cout << out;
    return 0;
}
