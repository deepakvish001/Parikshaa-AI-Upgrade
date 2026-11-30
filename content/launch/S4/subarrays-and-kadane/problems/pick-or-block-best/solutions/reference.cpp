#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    // (a) Pick: any rounds, at least 1. Take every positive score; if there is none, the best
    // single round. (b) Block: rounds in a row, at least 1. Kadane: start fresh or extend.
    // Totals reach 2 * 10^14, so long long.
    long long posSum = max(v[0], 0LL);
    long long top = v[0];
    long long cur = v[0];  // best total of a block that ends at the current round
    long long best = v[0];  // viz: first
    for (int i = 1; i < n; i++) {
        long long x = v[i];
        if (x > 0) posSum += x;
        top = max(top, x);
        cur = max(x, cur + x);  // start fresh at round i, or extend the block that ends at i - 1
        best = max(best, cur);  // viz: round
    }
    long long pick = top > 0 ? posSum : top;
    cout << pick << " " << best << "\n";
    return 0;
}
