#include <bits/stdc++.h>
using namespace std;

int cheapestKit(int k, const vector<int>& price, const vector<int>& covers) {
    const int INF = 1000000000;
    vector<int> dp(1 << k, INF);
    dp[0] = 0;
    for (int mask = 0; mask < (1 << k); mask++) {
        if (dp[mask] == INF) continue;
        for (size_t i = 0; i < price.size(); i++) {
            if (!(covers[i] & ~mask)) continue;
            int nxt = mask | covers[i];  // viz: add
            dp[nxt] = min(dp[nxt], dp[mask] + price[i]);
        }
    }
    return dp.back() < INF ? dp.back() : -1;
}

int main() {
    int k, m;
    cin >> k >> m;
    vector<int> price(m), covers(m, 0);
    for (int i = 0; i < m; i++) {
        int c, x;
        cin >> price[i] >> c;
        while (c--) {
            cin >> x;
            covers[i] |= 1 << (x - 1);
        }
    }
    cout << cheapestKit(k, price, covers) << '\n';
    return 0;
}
