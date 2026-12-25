#include <bits/stdc++.h>
using namespace std;

int lastBoat(const vector<int>& weight, const vector<int>& cap) {
    int n = weight.size(), k = cap.size();
    vector<vector<int>> later(n, vector<int>(k + 1, k));
    for (int i = 0; i < n; i++)
        for (int b = k - 1; b >= 0; b--) later[i][b] = cap[b] >= weight[i] ? b : later[i][b + 1];
    vector<pair<int, int>> dp(1 << n, {k, 0});
    dp[0] = {0, 0};
    for (int mask = 0; mask + 1 < (1 << n); mask++) {
        int boat = dp[mask].first, used = dp[mask].second;
        if (boat == k) continue;
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            pair<int, int> cand;
            if (weight[i] <= cap[boat] - used) {
                cand = {boat, used + weight[i]};  // viz: load
            } else {
                cand = {later[i][boat + 1], weight[i]};  // viz: next
            }
            dp[mask | 1 << i] = min(dp[mask | 1 << i], cand);
        }
    }
    return dp.back().first < k ? dp.back().first + 1 : -1;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> weight(n), cap(k);
    for (int& x : weight) cin >> x;
    for (int& x : cap) cin >> x;
    cout << lastBoat(weight, cap) << '\n';
    return 0;
}
