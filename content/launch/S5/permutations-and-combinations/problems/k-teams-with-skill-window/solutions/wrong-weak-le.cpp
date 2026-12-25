// Wrong: the "too weak" cut uses <=, so a branch whose best total is exactly L is thrown
// away although L itself is allowed.
#include <bits/stdc++.h>
using namespace std;
int n, k;
long long low_, high_;
long long a[64], pre[65];
long long go(int start, int need, long long total) {
    if (need > 0 && total + pre[n] - pre[n - need] <= low_) return 0;
    if (need == 0) return (total >= low_ && total <= high_) ? 1 : 0;
    long long count = 0;
    for (int i = start; i <= n - need; i++) {
        if (total + pre[i + need] - pre[i] > high_) break;
        count += go(i + 1, need - 1, total + a[i]);
    }
    return count;
}
int main() {
    cin >> n >> k >> low_ >> high_;
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a, a + n);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    cout << go(0, k, 0) << "\n";
}
