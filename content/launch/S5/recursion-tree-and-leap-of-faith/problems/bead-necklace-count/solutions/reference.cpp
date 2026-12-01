#include <bits/stdc++.h>
using namespace std;

// Number of R beads among the first p beads of N(k), for 0 <= p <= 2^k - 1.
// N(k) = N(k - 1) + "G" + flip(N(k - 1)); one call per level, at most 60 deep.
// p can be close to 2^60, so it is long long, and every shift is 1LL << ..., never 1 << ...
long long redPrefix(int k, long long p) {
    if (k == 1) {
        long long res = p;  // viz: base
        return res;
    }
    long long mid = 1LL << (k - 1);  // the middle bead, always G
    if (p < mid) {
        // Leap of faith: the first p beads all lie in the copy of N(k - 1).
        long long res = redPrefix(k - 1, p);  // viz: left
        return res;
    }
    // The first q beads of flip(N(k - 1)) are its last q beads, mirrored and with R and G swapped.
    // Their R count is q - (R in the last q beads of N(k - 1)), and the R of N(k - 1) cancel:
    // answer = q + redPrefix(k - 1, 2^k - 1 - p).
    long long q = p - mid;
    long long back = (1LL << k) - 1 - p;
    long long sub = redPrefix(k - 1, back);
    long long res = q + sub;  // viz: right
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int k;
        long long p;
        cin >> k >> p;
        out += to_string(redPrefix(k, p));
        out += '\n';
    }
    cout << out;
    return 0;
}
