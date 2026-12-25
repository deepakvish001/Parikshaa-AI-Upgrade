#include <bits/stdc++.h>
using namespace std;

long long smallestStart(int k, const vector<int>& f, const vector<int>& g) {
    int n = f.size();
    vector<pair<int, int>> cases(n);
    for (int i = 0; i < n; i++) cases[i] = {f[i], g[i]};
    auto key = [](const pair<int, int>& c) { return c.second >= c.first ? make_pair(0, c.first) : make_pair(1, -c.second); };
    sort(cases.begin(), cases.end(), [&](const pair<int, int>& a, const pair<int, int>& b) { return key(a) < key(b); });
    vector<long long> dp(k + 1, LLONG_MAX / 4);
    dp[0] = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long fee = cases[i].first, back = cases[i].second;
        for (int j = min(k, n - i); j >= 1; j--)
            dp[j] = dp[j - 1] >= LLONG_MAX / 8 ? dp[j] : min(dp[j], (long long)(int)max(fee, dp[j - 1] + fee - back));
    }
    return dp[k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> f(n), g(n);
    for (int i = 0; i < n; i++) cin >> f[i] >> g[i];
    cout << smallestStart(k, f, g) << '\n';
    return 0;
}
