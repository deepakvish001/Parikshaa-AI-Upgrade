#include <bits/stdc++.h>
using namespace std;

// First index i with up[i] >= x (up is sorted), or h if there is none: how many marks are below x.
int firstAtLeast(const vector<long long>& up, long long x) {
    int lo = 0, hi = (int)up.size() - 1, ans = (int)up.size();
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (up[mid] >= x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    sort(a.begin(), a.end());
    int h = (n + 1) / 2;                                  // the median and every mark above it
    vector<long long> up(a.begin() + n / 2, a.end());    // the upper half, sorted
    vector<long long> pre(h + 1, 0);                      // pre[c] = up[0] + ... + up[c - 1]
    for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
    string out;
    for (int t = 0; t < q; t++) {
        long long k;
        cin >> k;
        long long lo = up[0], hi = up[h - 1] + k / h;   // the median today always works; above hi it costs more than k
        long long ans = lo;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            int c = firstAtLeast(up, mid);                // marks of the upper half below mid
            long long cost = (long long)c * mid - pre[c]; // c * mid <= h * hi stays below 1.1 * 10^18
            if (cost <= k) {
                ans = mid;   // viz: yes
                lo = mid + 1;
            } else {
                hi = mid - 1;   // viz: no
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
