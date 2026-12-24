#include <bits/stdc++.h>
using namespace std;

int leastRent(const vector<int>& length, const vector<int>& clash, int h) {
    int n = length.size(), size = 1 << n;
    vector<int> rent(size, 0), dp(size, 0);
    vector<char> fine(size, 1);
    for (int s = 1; s < size; s++) {
        int i = __builtin_ctz(s), rest = s & (s - 1);
        rent[s] = max(rent[rest], length[i]);
        fine[s] = fine[rest] && !(clash[i] & rest) && __builtin_popcount(s) <= h;
    }
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, others = mask ^ low, best = 1000000000;
        for (int sub = others;; sub = (sub - 1) & others) {
            int day = sub | low;
            if (fine[day]) {
                int total = dp[mask ^ day] + rent[day];  // viz: try
                best = min(best, total);
            }
            if (!sub) break;
        }
        dp[mask] = best;
    }
    return dp.back();
}

int main() {
    int n, m, h;
    cin >> n >> m >> h;
    vector<int> length(n), clash(n, 0);
    for (int& x : length) cin >> x;
    while (m--) {
        int a, b;
        cin >> a >> b;
        clash[a - 1] |= 1 << (b - 1);
        clash[b - 1] |= 1 << (a - 1);
    }
    cout << leastRent(length, clash, h) << '\n';
    return 0;
}
