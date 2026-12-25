#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return one length per query.
vector<int> longestClimb(const vector<int>& v, const vector<pair<int, int>>& queries) {
    int n = v.size();
    vector<vector<int>> table(1, vector<int>(n, 1));
    for (int i = 1; i < n; i++)
        if (v[i] > v[i - 1]) table[0][i] = table[0][i - 1] + 1;
    vector<int> last(n, n - 1);
    for (int i = n - 2; i >= 0; i--) last[i] = v[i + 1] > v[i] ? last[i + 1] : i;
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& prev = table.back();
        vector<int> row;
        for (int i = 0; i + half < (int)prev.size(); i++) row.push_back(std::max(prev[i], prev[i + half]));
        table.push_back(row);
    }
    vector<int> out;
    for (auto [l, r] : queries) {
        int a = l - 1, b = r - 1;
        int end = std::min(last[a], b);
        int ans = end - a + 1;
        if (end < b) {
            int k = __lg(b - end);
            ans = std::max({ans, table[k][end + 1], table[k][b - (1 << k) + 1]});
        }
        out.push_back(ans);  // viz: ans
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : longestClimb(v, queries)) cout << x << '\n';
    return 0;
}
