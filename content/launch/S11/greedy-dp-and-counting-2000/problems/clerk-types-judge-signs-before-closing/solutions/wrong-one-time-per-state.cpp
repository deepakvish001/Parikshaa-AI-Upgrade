#include <bits/stdc++.h>
using namespace std;

int bestValue(int T, const vector<int>& a, const vector<int>& b, const vector<int>& v) {
    int n = a.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    auto key = [&](int i) { return a[i] < b[i] ? make_pair(0, a[i]) : make_pair(1, -b[i]); };
    sort(order.begin(), order.end(), [&](int i, int j) { return key(i) < key(j); });
    vector<vector<int>> dp(T + 1, vector<int>(T + 1, -1));
    vector<pair<int, int>> one(T + 1, {-1, 0});
    one[0] = {0, 0};
    for (int i : order)
        for (int c = T - a[i]; c >= 0; c--) {
            if (one[c].first < 0) continue;
            int s = max(one[c].second, c + a[i]) + b[i];
            pair<int, int> cand = {one[c].first + v[i], -s};
            if (s <= T && cand > make_pair(one[c + a[i]].first, -one[c + a[i]].second)) one[c + a[i]] = {cand.first, s};
        }
    int most = 0;
    for (auto& p : one) most = max(most, p.first);
    return most;
    dp[0][0] = 0;
    int best = 0;
    for (int i : order) {
        int need = a[i] + b[i];  // viz: take
        for (int clerk = T - need; clerk >= 0; clerk--) {
            for (int judge = clerk; judge <= T; judge++) {
                if (dp[clerk][judge] < 0) continue;
                int typed = clerk + a[i];
                int sign = max(judge, typed) + b[i];
                if (sign > T) continue;
                dp[typed][sign] = max(dp[typed][sign], dp[clerk][judge] + v[i]);
                best = max(best, dp[typed][sign]);
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> a(n), b(n), v(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i] >> v[i];
    cout << bestValue(T, a, b, v) << '\n';
    return 0;
}
