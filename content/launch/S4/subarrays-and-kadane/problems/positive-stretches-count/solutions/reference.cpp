#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> r(n + 1);
    for (int i = 1; i <= n; i++) cin >> r[i];
    // Days are 1-based: pre[i] = r[1] + ... + r[i], pre[0] = 0. Up to 4 * 10^12, so long long.
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + r[i];
    // The stretch of days lo..hi totals pre[hi] - pre[lo - 1]. Try every pair lo <= hi once.
    long long count = 0;
    for (int lo = 1; lo <= n; lo++) {
        long long base = pre[lo - 1];  // viz: start
        for (int hi = lo; hi <= n; hi++) {
            if (pre[hi] - base > 0) {  // strictly positive: a total of 0 is not good
                count++;  // viz: good
            }
        }
    }
    cout << count << "\n";
    return 0;
}
