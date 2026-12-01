#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long lo = *min_element(a.begin(), a.end());
    long long hi = *max_element(a.begin(), a.end());
    if (n == 1 || lo == hi) {
        cout << 0 << '\n';
        return 0;
    }
    // n buckets: value v goes to bucket (v - lo) * (n - 1) / (hi - lo); lo is in bucket 0, hi in bucket n - 1.
    // (v - lo) * (n - 1) reaches about 2 * 10^14, so it is computed in long long.
    vector<int> cnt(n, 0);
    vector<long long> bmin(n, 0), bmax(n, 0);
    for (long long v : a) {
        int b = (int)((v - lo) * (n - 1) / (hi - lo));
        if (cnt[b] == 0) {
            bmin[b] = v;
            bmax[b] = v;
        } else {
            bmin[b] = std::min(bmin[b], v);
            bmax[b] = std::max(bmax[b], v);
        }
        cnt[b]++;   // viz: put
    }
    long long best = 0;
    long long prev = bmax[0];   // bucket 0 is never empty: it holds lo
    for (int b = 1; b < n; b++) {
        if (cnt[b] == 0) continue;   // an empty bucket: the gap simply runs over it
        long long gap = bmin[b] - prev;
        best = std::max(best, gap);   // viz: gap
        prev = bmax[b];
    }
    cout << best << '\n';
    return 0;
}
