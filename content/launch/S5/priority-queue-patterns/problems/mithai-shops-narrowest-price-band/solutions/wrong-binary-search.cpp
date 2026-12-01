#include <bits/stdc++.h>
using namespace std;

// SLOW: tries every price as the left end lo and binary-searches every shop for its cheapest price
// >= lo. Correct, but O(N * k * log m): about 2 * 10^9 steps for 10^5 prices in 5000 shops.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int k;
        cin >> k;
        vector<vector<long long>> shops(k);
        vector<long long> all;
        for (auto& s : shops) {
            int m;
            cin >> m;
            s.resize(m);
            for (auto& x : s) {
                cin >> x;
                all.push_back(x);
            }
        }
        sort(all.begin(), all.end());
        all.erase(unique(all.begin(), all.end()), all.end());
        long long best = -1, lo = 0, hi = 0;
        int count = 0;
        for (long long a : all) {
            long long h = -1;
            bool ok = true;
            for (auto& s : shops) {
                auto it = lower_bound(s.begin(), s.end(), a);
                if (it == s.end()) {
                    ok = false;
                    break;
                }
                h = max(h, *it);
            }
            if (!ok) continue;
            if (best == -1 || h - a < best) {
                best = h - a;
                lo = a;
                hi = h;
                count = 1;
            } else if (h - a == best) {
                count++;
            }
        }
        cout << lo << ' ' << hi << ' ' << count << '\n';
    }
    return 0;
}
