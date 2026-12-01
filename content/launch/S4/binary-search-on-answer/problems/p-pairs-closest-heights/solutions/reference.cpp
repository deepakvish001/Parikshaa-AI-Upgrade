#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p;
    cin >> n >> p;
    vector<int> h(n);
    for (auto& x : h) cin >> x;
    sort(h.begin(), h.end());
    int lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];   // with x = the whole spread, any p pairs are allowed
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        // check: greedy from the lowest altitude, pair neighbours whose gap is at most mid
        int cnt = 0;
        int i = 0;
        while (i + 1 < n && cnt < p) {
            if (h[i + 1] - h[i] <= mid) {
                cnt++;
                i += 2;
            } else {
                i++;
            }
        }
        if (cnt >= p) {   // viz: check
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';   // viz: answer
    return 0;
}
