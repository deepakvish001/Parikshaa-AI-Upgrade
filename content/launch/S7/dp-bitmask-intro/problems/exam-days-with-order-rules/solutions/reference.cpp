#include <bits/stdc++.h>
using namespace std;

int bestTimetable(int n, const vector<vector<int>>& score, const vector<int>& before) {
    vector<int> dp(1 << n, -1);
    dp[0] = 0;
    for (int mask = 0; mask + 1 < (1 << n); mask++) {
        if (dp[mask] < 0) continue;
        int day = __builtin_popcount(mask);
        for (int p = 0; p < n; p++) {
            if ((mask >> p & 1) || (before[p] & mask) != before[p]) continue;
            int total = dp[mask] + score[p][day];  // viz: hold
            dp[mask | 1 << p] = max(dp[mask | 1 << p], total);
        }
    }
    return dp.back();
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> score(n, vector<int>(n));
    for (auto& row : score)
        for (int& x : row) cin >> x;
    vector<int> before(n, 0);
    while (m--) {
        int a, b;
        cin >> a >> b;
        before[b - 1] |= 1 << (a - 1);
    }
    cout << bestTimetable(n, score, before) << '\n';
    return 0;
}
