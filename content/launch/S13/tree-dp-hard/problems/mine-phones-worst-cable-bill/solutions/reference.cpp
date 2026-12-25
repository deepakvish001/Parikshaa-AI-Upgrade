#include <bits/stdc++.h>
using namespace std;

// up[i], w[i] for i = 2..n and a[i] for i = 1..n. Return the largest profit.
long long bestProfit(int n, int m, const vector<int>& up, const vector<long long>& w, const vector<long long>& a) {
    int k = 2 * m;
    vector<vector<long long>> dp(n + 1);
    for (int v = 1; v <= n; v++) dp[v] = {0, a[v]};
    for (int v = n; v > 1; v--) {
        vector<long long> below = move(dp[v]);
        for (int j = 0; j < (int)below.size(); j++) below[j] -= w[v] * min(j, k - j);
        int p = up[v];
        const vector<long long>& mine = dp[p];
        vector<long long> out(min<int>(k, below.size() + mine.size() - 2) + 1, LLONG_MIN);
        for (int i = 0; i < (int)mine.size(); i++)
            for (int j = 0; j < (int)below.size() && i + j <= k; j++)
                out[i + j] = max(out[i + j], mine[i] + below[j]);
        dp[p] = move(out);  // viz: merge
    }
    return dp[1][k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n + 1), w(n + 1);
    vector<int> up(n + 1);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 2; i <= n; i++) cin >> up[i] >> w[i];
    cout << bestProfit(n, m, up, w, a) << '\n';
    return 0;
}
