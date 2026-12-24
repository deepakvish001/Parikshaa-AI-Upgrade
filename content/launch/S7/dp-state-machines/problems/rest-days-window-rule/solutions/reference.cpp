#include <bits/stdc++.h>
using namespace std;

int bestBreaks(int n, int w, int r, const vector<int>& joy) {
    int size = 1 << (w - 1), full = size - 1;
    vector<int> dp(size, -1);
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        vector<int> next(size, -1);
        for (int mask = 0; mask < size; mask++) {
            int value = dp[mask];
            if (value < 0) continue;
            int study = (mask << 1) & full;
            next[study] = max(next[study], value);
            if (__builtin_popcount(mask) < r) {
                int off = ((mask << 1) | 1) & full;
                next[off] = max(next[off], value + joy[i]);
            }
        }
        dp = next;  // viz: day
    }
    return *max_element(dp.begin(), dp.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w, r;
    cin >> n >> w >> r;
    vector<int> joy(n);
    for (int& v : joy) cin >> v;
    cout << bestBreaks(n, w, r, joy) << '\n';
    return 0;
}
