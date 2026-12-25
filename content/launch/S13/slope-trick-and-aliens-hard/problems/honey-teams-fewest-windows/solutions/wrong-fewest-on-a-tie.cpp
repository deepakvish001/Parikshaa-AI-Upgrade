#include <bits/stdc++.h>
using namespace std;

// Best score with this fee and, on a tie, the most teams.
pair<long long, long long> plan(int n, int width, const vector<long long>& pre, long long fee) {
    const long long base = 1 << 17;
    vector<long long> dp(n + 1, 0);
    for (int i = width; i <= n; i++) {
        long long take = dp[i - width] + (pre[i] - pre[i - width] - fee) * base + 1;
        dp[i] = max(dp[i - 1], take);
    }
    return {dp[n] / base, dp[n] % base};
}

// Return the smallest number of teams that brings at least need kg, or -1.
int fewestTeams(int n, int width, long long need, const vector<int>& kilos) {
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + kilos[i];
    if (plan(n, width, pre, 0).first < need) return -1;
    long long lo = 1, hi = 1;
    for (int i = width; i <= n; i++) hi = max(hi, pre[i] - pre[i - width] + 1);
    while (hi - lo > 1) {
        long long fee = (lo + hi) / 2;
        auto [score, teams] = plan(n, width, pre, fee);
        long long honey = score + fee * teams;  // viz: try
        if (honey >= need) lo = fee;
        else hi = fee;
    }
    auto [few, teams] = plan(n, width, pre, lo + 1);
    return (int)teams + (few + (lo + 1) * teams < need ? 1 : 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, width;
    long long need;
    cin >> n >> width >> need;
    vector<int> kilos(n);
    for (int& x : kilos) cin >> x;
    cout << fewestTeams(n, width, need, kilos) << '\n';
    return 0;
}
