#include <bits/stdc++.h>
using namespace std;

int fewestWorkers(int n, int C, int s, const vector<int>& t, const vector<int>& tool, const vector<pair<int, int>>& rules) {
    vector<int> need(n, 0);
    for (auto& rule : rules) need[rule.second - 1] |= 1 << (rule.first - 1);
    int full = (1 << n) - 1;
    const int big = 1000000000;
    vector<int> dp((full + 1) * 4, big);
    for (int j = 0; j < n; j++)
        if (need[j] == 0) dp[(1 << j) * 4 + tool[j] - 1] = 10000 + t[j];
    for (int mask = 1; mask < full; mask++) {
        int base = mask * 4;  // viz: mask
        for (int j = 0; j < n; j++) {
            if ((mask >> j & 1) || (need[j] & mask) != need[j]) continue;
            int kind = tool[j] - 1, best = big;
            for (int k = 0; k < 4; k++) {
                int v = dp[base + k];
                if (v >= big) continue;
                int total = v % 10000 + t[j] + (k != kind ? s : 0);
                int value = total <= C ? v / 10000 * 10000 + total : (v / 10000 + 1) * 10000 + t[j];
                best = std::min(best, value);
            }
            int set_at = (mask | 1 << j) * 4;
            int old = big, old_k = kind;
            for (int k = 0; k < 4; k++)
                if (dp[set_at + k] < old) old = dp[set_at + k], old_k = k;
            if (best < old) {
                dp[set_at + old_k] = big;
                dp[set_at + kind] = best;
            }
        }
    }
    int result = big;
    for (int k = 0; k < 4; k++) result = std::min(result, dp[full * 4 + k]);
    return result / 10000;
}

int main() {
    int n, m, C, s;
    cin >> n >> m >> C >> s;
    vector<int> t(n), tool(n);
    for (int& x : t) cin >> x;
    for (int& x : tool) cin >> x;
    vector<pair<int, int>> rules(m);
    for (auto& r : rules) cin >> r.first >> r.second;
    cout << fewestWorkers(n, C, s, t, tool, rules) << '\n';
    return 0;
}
