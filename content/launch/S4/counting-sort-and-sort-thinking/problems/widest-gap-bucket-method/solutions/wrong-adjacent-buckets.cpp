#include <bits/stdc++.h>
using namespace std;

// Bug: compares only buckets that sit right next to each other (b - 1 and b, both non-empty).
// A gap that runs over 1 or more empty buckets is never measured, and that is often the widest one.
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
    vector<int> cnt(n, 0);
    vector<long long> bmin(n, 0), bmax(n, 0);
    for (long long v : a) {
        int b = (int)((v - lo) * (n - 1) / (hi - lo));
        if (cnt[b] == 0) bmin[b] = bmax[b] = v;
        else {
            bmin[b] = std::min(bmin[b], v);
            bmax[b] = std::max(bmax[b], v);
        }
        cnt[b]++;
    }
    long long best = 0;
    for (int b = 1; b < n; b++) {
        if (cnt[b] > 0 && cnt[b - 1] > 0) best = std::max(best, bmin[b] - bmax[b - 1]);
    }
    cout << best << '\n';
    return 0;
}
