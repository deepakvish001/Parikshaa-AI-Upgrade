#include <bits/stdc++.h>
using namespace std;

int countOrders(int n, int k, const string& p) {
    const int MOD = 1000000007;
    int m = p.size();
    vector<array<pair<int, int>, 2>> step(m);
    for (int s = 0; s < m; s++) {
        for (int c = 0; c < 2; c++) {
            string t = p.substr(0, s) + "LR"[c];
            int found = t == p;
            int len = min((int)t.size(), m - 1);
            while (t.compare(t.size() - len, len, p, 0, len) != 0) len--;
            step[s][c] = {len, found};
        }
    }
    vector<vector<int>> dp(m, vector<int>(k + 1, 0));
    dp[0][0] = 1;
    for (int position = 0; position < n; position++) {
        vector<vector<int>> next(m, vector<int>(k + 1, 0));
        for (int s = 0; s < m; s++) {
            for (auto [target, found] : step[s]) {
                for (int c = found; c <= k; c++) next[target][c] = (next[target][c] + dp[s][c - found]) % MOD;
            }
        }
        dp = next;  // viz: place
    }
    long long total = 0;
    for (int s = 0; s < m; s++) total += dp[s][k];
    return total % MOD;
}

int main() {
    int n, k;
    string p;
    cin >> n >> k >> p;
    cout << countOrders(n, k, p) << '\n';
    return 0;
}
