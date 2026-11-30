#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every split point k it runs Kadane again on days 0..k and on days
// k+1..n-1. That is O(n) per split and O(n^2) in all: about 4 * 10^10 steps for 2 * 10^5 days.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long ans = LLONG_MIN;
    for (int k = 0; k + 1 < n; k++) {
        long long cur = 0, bestL = LLONG_MIN;
        for (int i = 0; i <= k; i++) {
            cur = a[i] + max(cur, 0LL);
            bestL = max(bestL, cur);
        }
        long long bestR = LLONG_MIN;
        cur = 0;
        for (int i = k + 1; i < n; i++) {
            cur = a[i] + max(cur, 0LL);
            bestR = max(bestR, cur);
        }
        ans = max(ans, bestL + bestR);
    }
    cout << ans << '\n';
    return 0;
}
