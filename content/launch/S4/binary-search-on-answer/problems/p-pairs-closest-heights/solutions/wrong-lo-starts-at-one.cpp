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
    // Mistake: "a gap is at least 1", so the search starts at lo = 1 (and ans = hi, at least 1).
    // 2 satellites at the same altitude have gap 0, and then the answer 0 is never tried.
    int lo = 1, hi = max(1, h[n - 1] - h[0]), ans = hi;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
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
        if (cnt >= p) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
