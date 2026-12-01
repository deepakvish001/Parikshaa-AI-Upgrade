#include <bits/stdc++.h>
using namespace std;

// Wrong: after the scan it counts the leftover tail as 1 more part even when the tail is less
// sweet than x. That tail cannot stand alone, so the check says yes too often: the answer is too big.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> s(n);
    long long total = 0;
    for (auto &v : s) {
        cin >> v;
        total += v;
    }
    long long need = k + 1, lo = 1, hi = total / need, ans = 1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = 0, cur = 0;
        for (long long v : s) {
            cur += v;
            if (cur >= mid) {
                cnt++;
                cur = 0;
            }
        }
        if (cur > 0) cnt++;   // the tail, sweet enough or not
        if (cnt >= need) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
