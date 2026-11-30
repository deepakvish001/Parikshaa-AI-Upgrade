#include <bits/stdc++.h>
using namespace std;

// The boxes of this level have the sizes lo..hi, and hi is lo or lo + 1.
// Sizes never grow from one level to the next, so a size is new exactly
// when it is smaller than the last size counted.
long long countSizes(long long lo, long long hi, long long last) {
    long long fresh = 0;
    if (hi < last) {
        fresh++;
        last = hi;
    }
    if (lo < last) {
        fresh++;
        last = lo;
    }
    // Base case: every box of this level has size 1, so nothing splits any more.
    if (hi == 1) {
        return fresh;  // viz: base
    }
    long long small = (lo > 1) ? lo : hi;  // viz: level
    // The next level holds the halves of the boxes that still split.
    return fresh + countSizes(small / 2, (hi + 1) / 2, last);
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
        out += to_string(countSizes(n, n, n + 1));
        out += '\n';
    }
    cout << out;
    return 0;
}
