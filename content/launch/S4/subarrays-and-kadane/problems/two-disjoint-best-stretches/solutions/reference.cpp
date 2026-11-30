#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // a[0..n-1]: the earning of each day
    for (auto &x : a) cin >> x;
    // right[i] = the best block that lies inside days i..n-1 (Kadane run from the right end)
    vector<long long> right(n);
    long long run = 0;   // best block that starts on day i
    for (int i = n - 1; i >= 0; i--) {
        run = a[i] + max(run, 0LL);   // start fresh on day i, or extend the block that starts on day i + 1
        right[i] = (i == n - 1) ? run : max(right[i + 1], run);   // viz: right
    }
    // left to right: cur = best block that ends on day i, leftBest = best block inside days 0..i
    long long cur = 0, leftBest = LLONG_MIN, ans = LLONG_MIN;
    for (int i = 0; i + 1 < n; i++) {   // the Maths club ends by day i, the Art club starts after it
        cur = a[i] + max(cur, 0LL);
        leftBest = max(leftBest, cur);
        ans = max(ans, leftBest + right[i + 1]);   // viz: split
    }
    cout << ans << '\n';
    return 0;
}
