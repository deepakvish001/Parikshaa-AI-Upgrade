#include <bits/stdc++.h>
using namespace std;

// Bug: the bucket id is a[j] / w, and C++ division rounds toward 0. So every reading from -(w - 1)
// to w - 1 lands in bucket 0, a bucket 2w - 1 wide. 2 readings in it can differ by more than t,
// but the code trusts "same bucket" without checking the difference.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<long long> a(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    long long w = t + 1;
    unordered_map<long long, int> last;
    for (int j = 1; j <= n; j++) {
        long long b = a[j] / w;
        int best = 0;
        auto same = last.find(b);
        if (same != last.end() && j - same->second <= k) best = same->second;   // same bucket: trusted
        for (long long nb : {b - 1, b + 1}) {
            auto it = last.find(nb);
            if (it == last.end()) continue;
            int i = it->second;
            if (j - i <= k && llabs(a[i] - a[j]) <= t && i > best) best = i;
        }
        if (best > 0) {
            cout << best << ' ' << j << '\n';
            return 0;
        }
        last[b] = j;
    }
    cout << -1 << '\n';
    return 0;
}
