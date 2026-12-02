#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> w(n), t(n);   // dish i is bit i of a mask
    for (int i = 0; i < n; i++) cin >> w[i] >> t[i];
    int full = 1 << n;
    // wsum[mask], tsum[mask]: total weight and taste of the dishes in mask.
    // mask = rest + its lowest dish, and rest < mask is already done.
    vector<long long> wsum(full, 0), tsum(full, 0);
    for (int mask = 1; mask < full; mask++) {
        int low = mask & -mask;
        int i = __builtin_ctz(low);
        int rest = mask ^ low;
        wsum[mask] = wsum[rest] + w[i];
        tsum[mask] = tsum[rest] + t[i];   // viz: build
    }
    // Sort the packs by weight. Walk them from light to heavy and keep a pack
    // only when its taste beats every lighter pack: the best taste so far, a prefix maximum.
    vector<int> order(full);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return wsum[a] < wsum[b]; });
    vector<long long> ws = {0}, bs = {0};   // the empty pack first
    for (int m : order) {
        if (tsum[m] > bs.back()) {
            ws.push_back(wsum[m]);
            bs.push_back(tsum[m]);
        }
    }
    string out;
    while (q--) {
        long long cap;
        cin >> cap;
        // Closed binary search: the last k with ws[k] <= cap. ws[0] = 0 <= cap, so k >= 0.
        int lo = 0, hi = (int)ws.size() - 1, k = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (ws[mid] <= cap) {
                k = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        long long ans = bs[k];
        out += to_string(ans);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}
