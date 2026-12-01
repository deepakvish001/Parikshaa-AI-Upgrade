#include <bits/stdc++.h>
using namespace std;

// How many combos cost at most x? p and d are sorted; j only moves left while i moves right.
long long countLe(const vector<long long>& p, const vector<long long>& d, long long x) {
    int j = (int)d.size() - 1;
    long long cnt = 0;   // up to 10^10 combos: needs 64 bits
    for (long long price : p) {
        while (j >= 0 && price + d[j] > x) j--;
        if (j < 0) break;   // every later paratha is dearer still: no drink fits
        cnt += j + 1;
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<long long> p(n), d(m);
    for (auto& v : p) cin >> v;
    for (auto& v : d) cin >> v;
    sort(p.begin(), p.end());
    sort(d.begin(), d.end());
    long long lo = p[0] + d[0], hi = p[n - 1] + d[m - 1];   // the cheapest and the dearest combo
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long c = countLe(p, d, mid);
        if (c >= k) {
            ans = mid;   // viz: yes
            hi = mid - 1;
        } else {
            lo = mid + 1;   // viz: no
        }
    }
    long long same = countLe(p, d, ans) - countLe(p, d, ans - 1);   // viz: tie
    cout << ans << ' ' << same << '\n';
    return 0;
}
