#include <bits/stdc++.h>
using namespace std;

static long long upto(long long n, int k) {
    if (n == 0) return 0;
    string s = to_string(n);
    int first = s[0] - '0';
    vector<array<long long, 10>> dp(k);
    for (auto& row : dp) row.fill(0);
    for (int d = 1; d < first; d++) dp[d % k][d]++;
    bool tight = true;
    int rest = first % k, last = first;
    for (size_t i = 1; i < s.size(); i++) {
        int limit = s[i] - '0';
        vector<array<long long, 10>> nw(k);
        for (auto& row : nw) row.fill(0);
        for (int r = 0; r < k; r++)
            for (int a = 0; a < 10; a++) {
                if (!dp[r][a]) continue;
                for (int d = 0; d < 10; d++)
                    if (d != a) nw[(r + d) % k][d] += dp[r][a];
            }
        for (int d = 1; d < 10; d++) nw[d % k][d]++;
        if (tight) {
            for (int d = 0; d < limit; d++)
                if (d != last) nw[(rest + d) % k][d]++;
            tight = limit != last;
            rest = (rest + limit) % k;
            last = limit;
        }
        dp = nw;  // viz: place
    }
    long long total = tight && rest == 0 ? 1 : 0;
    for (int a = 0; a < 10; a++) total += dp[0][a];
    return total;
}

long long luckyBills(long long lo, long long hi, int k) {
    return upto(hi, k) - upto(lo - 1, k);
}

int main() {
    long long lo, hi;
    int k;
    cin >> lo >> hi >> k;
    cout << luckyBills(lo, hi, k) << '\n';
    return 0;
}
