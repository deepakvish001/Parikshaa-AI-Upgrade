#include <bits/stdc++.h>
using namespace std;

// Right search, slow check: it counts the combos of at most x by looking at every pair,
// n * m additions per check. With 4 * 10^4 parathas and drinks that is 1.6 * 10^9 per check.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<long long> p(n), d(m);
    for (auto& v : p) cin >> v;
    for (auto& v : d) cin >> v;
    long long lo = *min_element(p.begin(), p.end()) + *min_element(d.begin(), d.end());
    long long hi = *max_element(p.begin(), p.end()) + *max_element(d.begin(), d.end());
    auto countLe = [&](long long x) {
        long long cnt = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (p[i] + d[j] <= x) cnt++;
        return cnt;
    };
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (countLe(mid) >= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << ' ' << countLe(ans) - countLe(ans - 1) << '\n';
    return 0;
}
