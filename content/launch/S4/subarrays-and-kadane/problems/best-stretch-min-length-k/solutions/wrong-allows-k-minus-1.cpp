#include <bits/stdc++.h>
using namespace std;

// Bug: off by one in the window. It lets the stretch start at j + 1 with j <= i - k + 1, so a
// stretch of only k - 1 days is allowed (and for k = 1 the empty stretch, total 0).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> pre(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        pre[i] = pre[i - 1] + x;
    }
    long long low = LLONG_MAX, best = LLONG_MIN;
    for (int i = k - 1; i <= n; i++) {
        low = std::min(low, pre[i - k + 1]);
        best = std::max(best, pre[i] - low);
    }
    cout << best << '\n';
    return 0;
}
