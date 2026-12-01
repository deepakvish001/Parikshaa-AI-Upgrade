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
    long long total = 0;
    for (long long x : c) total += x;
    string out;
    for (int j = 0; j < q; j++) {
        long long g;
        cin >> g;
        long long lo = 1, hi = total / g, ans = 0;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            // Mistake: forgets the swaps. It asks "are there g batteries that each last mid hours on their own?",
            // so it never lets 2 short batteries share 1 torch.
            long long k = lower_bound(c.begin(), c.end(), mid) - c.begin();
            bool ok = m - k >= g;
            if (ok) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
