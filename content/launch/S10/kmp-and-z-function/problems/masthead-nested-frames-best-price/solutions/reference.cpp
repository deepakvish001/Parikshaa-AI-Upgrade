#include <bits/stdc++.h>
using namespace std;

// v[L - 1] is the price of length L. Return the best total.
long long bestPrice(const string& s, const vector<long long>& v) {
    int n = s.size();
    vector<int> pi(n + 1, 0);
    vector<long long> dp(n + 1, 0), best(n + 1, 0);
    int k = 0, j = 0;
    for (int i = 1; i <= n; i++) {
        char ch = s[i - 1];
        if (i > 1) {
            while (k > 0 && s[k] != ch) k = pi[k];
            if (s[k] == ch) k++;
            pi[i] = k;
            while (j > 0 && s[j] != ch) j = pi[j];
            if (s[j] == ch) j++;
            while (2 * j > i) j = pi[j];
        }
        dp[i] = v[i - 1] + best[j];  // viz: take
        best[i] = std::max(dp[i], best[pi[i]]);
    }
    return dp[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    vector<long long> v(s.size());
    for (auto& x : v) cin >> x;
    cout << bestPrice(s, v) << '\n';
    return 0;
}
