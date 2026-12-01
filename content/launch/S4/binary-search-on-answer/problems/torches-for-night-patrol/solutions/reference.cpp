#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> c(m);
    for (auto& x : c) cin >> x;
    sort(c.begin(), c.end());
    vector<long long> pre(m + 1, 0);   // pre[k]: total charge of the k weakest batteries
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + c[i];
    string out;
    for (int j = 0; j < q; j++) {
        long long g;
        cin >> g;
        long long lo = 1, hi = pre[m] / g, ans = 0;   // T = 0 always works; g torches burn g hours per hour
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            long long k = lower_bound(c.begin(), c.end(), mid) - c.begin();   // c[0..k-1] < mid
            long long full = m - k;   // the others give mid hours each, never more
            bool ok = full >= g || pre[k] + mid * full >= g * mid;   // viz: check
            if (ok) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
