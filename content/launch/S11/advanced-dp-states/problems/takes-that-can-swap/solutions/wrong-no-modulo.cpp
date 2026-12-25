#include <bits/stdc++.h>
using namespace std;

int countFilms(int m, int length, const vector<pair<int, int>>& shared) {
    const int MOD = 1000000007;
    vector<int> open(m);
    for (int c = 0; c < m; c++) open[c] = ((1 << m) - 1) ^ (1 << c);
    for (auto [u, v] : shared) {
        open[u - 1] &= ~(1 << (v - 1));
        open[v - 1] &= ~(1 << (u - 1));
    }
    vector<int> dp(1 << m, 0), nx(1 << m, 0);
    dp[0] = 1;
    for (int step = 0; step < length; step++) {
        fill(nx.begin(), nx.end(), 0);
        for (int banned = 0; banned < (1 << m); banned++) {
            if (!dp[banned]) continue;
            for (int c = 0; c < m; c++) {
                if (banned >> c & 1) continue;
                int after = (banned | ((1 << c) - 1)) & open[c];
                nx[after] = (int)((unsigned)nx[after] + (unsigned)dp[banned]);  // viz: add
            }
        }
        dp.swap(nx);
    }
    int total = 0;
    for (int x : dp) total = (total + x) % MOD;
    return total;
}

int main() {
    int m, length, p;
    cin >> m >> length >> p;
    vector<pair<int, int>> shared(p);
    for (auto& [u, v] : shared) cin >> u >> v;
    cout << countFilms(m, length, shared) << '\n';
    return 0;
}
