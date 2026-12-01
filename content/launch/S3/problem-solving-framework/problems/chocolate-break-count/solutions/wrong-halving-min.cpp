#include <bits/stdc++.h>
using namespace std;

// Bug: believes that breaking each piece "in half, then the halves in half" is the
// fastest way, and counts only the rounds of halving: ceil(log2 r) + ceil(log2 c)
// per piece. But 1 break splits 1 piece; a round of halving on 2 pieces is 2 breaks.
// The maximum it prints (r * c - 1 per piece) is right; the minimum is too small.
static int ceilLog2(long long x) {
    int t = 0;
    while ((1LL << t) < x) t++;
    return t;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int box = 0; box < q; box++) {
        int k;
        cin >> k;
        long long lo = 0, hi = 0;
        for (int j = 0; j < k; j++) {
            long long r, c;
            cin >> r >> c;
            lo += ceilLog2(r) + ceilLog2(c);
            hi += r * c - 1;
        }
        out += to_string(lo) + " " + to_string(hi) + "\n";
    }
    cout << out;
    return 0;
}
