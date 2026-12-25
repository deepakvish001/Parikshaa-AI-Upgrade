#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return one count per query.
vector<int> fewestZones(const vector<int>& a, int d, const vector<pair<int, int>>& queries) {
    int n = a.size(), levels = __lg(n) + 1;
    vector<vector<int>> top(levels, a), bottom(levels, a), jump(levels, vector<int>(n + 1, n));
    for (int k = 1; k < levels; k++)
        for (int i = 0; i + (1 << k) <= n; i++) {
            top[k][i] = std::max(top[k - 1][i], top[k - 1][i + (1 << (k - 1))]);
            bottom[k][i] = std::min(bottom[k - 1][i], bottom[k - 1][i + (1 << (k - 1))]);
        }
    for (int i = 0; i < n; i++) {
        int at = i, high = a[i], low = a[i];
        for (int k = levels - 1; k >= 0; k--) {
            if (at + (1 << k) > n) continue;
            int x = std::max(high, top[k][at]), y = std::min(low, bottom[k][at]);
            if (x - y <= d) {
                at += 1 << k;
                high = x;
                low = y;
            }
        }
        jump[0][i] = at;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 0; i <= n; i++) jump[k][i] = jump[k - 1][jump[k - 1][i]];
    vector<int> out;
    for (auto [l, r] : queries) {
        int at = l - 1, ans = 1;
        for (int k = levels - 1; k >= 0; k--)
            if (jump[k][at] <= r - 1) {
                at = jump[k][at];
                ans += 1 << k;
            }
        out.push_back(ans);  // viz: ans
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, d;
    cin >> n >> q >> d;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : fewestZones(a, d, queries)) cout << x << '\n';
    return 0;
}
