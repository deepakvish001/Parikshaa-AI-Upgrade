#include <bits/stdc++.h>
using namespace std;

long long bestProfit(const vector<int>& v, int w, int lo, int hi) {
    int half = 1 << (w - 1);
    const long long NONE = LLONG_MIN;
    vector<long long> dp(half, NONE);
    dp[0] = 0;
    for (int i = 0; i < (int)v.size(); i++) {
        vector<long long> nw(half, NONE);
        for (int mask = 0; mask < half; mask++) {
            if (dp[mask] == NONE) continue;
            for (int bit = 0; bit < 2; bit++) {
                int block = mask * 2 + bit;
                int c = __builtin_popcount(block);
                if (i >= w - 1 && (c < lo || c > hi)) continue;
                int key = block & (half - 1);
                nw[key] = std::max(nw[key], dp[mask] + (bit ? (long long)v[i] : 0LL));
            }
        }
        dp = nw;  // viz: night
    }
    return (int)*max_element(dp.begin(), dp.end());
}

int main() {
    int n, w, lo, hi;
    cin >> n >> w >> lo >> hi;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << bestProfit(v, w, lo, hi) << '\n';
    return 0;
}
