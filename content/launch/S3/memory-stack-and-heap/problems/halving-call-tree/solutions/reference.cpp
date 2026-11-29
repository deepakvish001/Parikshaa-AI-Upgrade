#include <bits/stdc++.h>
using namespace std;

// b = number of bits of n (0 for n = 0). Then depth = b + 1 and calls = 2^(b+1) - 1.
// For n <= 10^18, b <= 60, so calls <= 2^61 - 1: long long, and the shift must be 1LL << ...
pair<long long, int> callsAndDepth(long long n) {
    int bits = 0;                                 // viz: start
    long long m = n;
    while (m > 0) {
        m /= 2;
        bits++;                                   // viz: halve
    }
    int depth = bits + 1;
    long long calls = (1LL << (bits + 1)) - 1;
    return {calls, depth};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;
        auto [calls, depth] = callsAndDepth(n);
        out += to_string(calls) + " " + to_string(depth) + "\n";   // viz: answer
    }
    cout << out;
    return 0;
}
