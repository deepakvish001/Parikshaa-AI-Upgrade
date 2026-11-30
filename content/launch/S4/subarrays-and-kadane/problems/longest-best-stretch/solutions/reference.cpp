#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    // Kadane with lengths. cur, curLen: the best total of a block that ends today, and the
    // most days such a block can have. Start every value from day 1, never from 0.
    // Totals reach 2 * 10^14, so long long.
    long long cur = p[0];
    int curLen = 1;
    long long best = p[0];
    int bestLen = 1;  // viz: first
    for (int i = 1; i < n; i++) {
        long long x = p[i];
        if (cur >= 0) {
            // Extend. A running total of exactly 0 loses nothing and keeps the extra days.
            cur += x;
            curLen++;  // viz: extend
        } else {
            cur = x; curLen = 1;  // viz: fresh
        }
        if (cur > best || (cur == best && curLen > bestLen)) {
            best = cur; bestLen = curLen;  // viz: better
        }
    }
    cout << best << " " << bestLen << "\n";
    return 0;
}
