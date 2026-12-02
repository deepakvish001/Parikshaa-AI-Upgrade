#include <bits/stdc++.h>
using namespace std;

// Bug: sorts the packs by weight and prints the taste of the heaviest pack that fits, with no
// prefix maximum. A heavier pack is not always tastier, so a lighter pack can beat it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> w(n), t(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> t[i];
    int full = 1 << n;
    vector<pair<long long, long long>> packs(full, {0, 0});   // (weight, taste)
    for (int mask = 1; mask < full; mask++) {
        int low = mask & -mask;
        int i = __builtin_ctz(low);
        packs[mask] = {packs[mask ^ low].first + w[i], packs[mask ^ low].second + t[i]};
    }
    sort(packs.begin(), packs.end());
    string out;
    while (q--) {
        long long cap;
        cin >> cap;
        int lo = 0, hi = full - 1, k = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (packs[mid].first <= cap) {
                k = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(packs[k].second);
        out += '\n';
    }
    cout << out;
    return 0;
}
