#include <bits/stdc++.h>
using namespace std;

// h[i] is the bundles of row i (0-based). Each trip is {l, r, v} with 1-based l, r. Return k or -1.
int fewestTrips(const vector<long long>& h, const vector<array<int, 3>>& trips) {
    int n = h.size();
    vector<long long> diff(n + 1, 0);
    long long cur = 0;
    size_t k = 0;
    for (int i = 0; i < n; i++) {
        cur += diff[i];  // viz: row
        while (cur < h[i]) {
            if (k == trips.size()) return -1;
            int l = trips[k][0], r = trips[k][1], v = trips[k][2];
            k++;  // viz: take
            if (r > i) {
                diff[max(l - 1, i)] += v;
                diff[r] -= v;
                cur += v;
                if (l - 1 > i) diff[i + 1] -= v;
            }
        }
    }
    return (int)k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    vector<array<int, 3>> trips(q);
    for (auto& t : trips) cin >> t[0] >> t[1] >> t[2];
    cout << fewestTrips(h, trips) << '\n';
    return 0;
}
