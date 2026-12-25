#include <bits/stdc++.h>
using namespace std;

// v: the pays in the order the orders arrive. Return the largest total.
long long bestEarning(const vector<int>& v) {
    const int top = 30;
    vector<int> dp(top + 1, -1);
    dp[0] = 0;
    for (int pay : v) {
        vector<int> nw(top + 1, -1);
        for (int t = 0; t <= top; t++) {
            if (dp[t] < 0) continue;
            int down = t ? t - 1 : 0;
            nw[down] = std::max(nw[down], dp[t]);
            if (t < top) nw[t + 1] = std::max(nw[t + 1], (int)((unsigned)dp[t] + (pay >> t)));
        }
        dp = nw;  // viz: order
    }
    return *max_element(dp.begin(), dp.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << bestEarning(v) << '\n';
    return 0;
}
