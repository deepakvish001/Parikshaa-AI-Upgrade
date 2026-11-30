#include <bits/stdc++.h>
using namespace std;

// Distance between markers x and y: the bigger one minus the smaller one, so it is never
// negative. x and y are long long, so a gap of 4 * 10^9 does not overflow.
long long absDiff(long long x, long long y) {
    long long d;
    if (x > y) {
        d = x - y;  // viz: x-bigger
    } else {
        d = y - x;  // viz: y-bigger
    }
    return d;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long x, y;
        cin >> x >> y;
        long long gap = absDiff(x, y);  // viz: gap
        out += to_string(gap);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
