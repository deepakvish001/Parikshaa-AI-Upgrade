#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return one count per query.
vector<int> baseCount(const vector<int>& c, const vector<pair<int, int>>& queries) {
    int n = c.size();
    vector<vector<int>> table(1, c);
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& prev = table.back();
        vector<int> row;
        for (int i = 0; i + half < (int)prev.size(); i++) row.push_back(__gcd(prev[i], prev[i + half]));
        table.push_back(row);
    }
    map<int, vector<int>> where;
    for (int i = 0; i < n; i++) where[c[i]].push_back(i + 1);
    vector<int> out;
    for (auto [l, r] : queries) {
        int k = __lg(r - l + 1);
        int g = __gcd(table[k][l - 1], table[k][r - (1 << k)]);
        int ans = 0;
        auto it = where.find(g);
        if (it != where.end()) {
            const vector<int>& spots = it->second;
            ans = upper_bound(spots.begin(), spots.end(), r) - lower_bound(spots.begin(), spots.end(), l);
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
    vector<int> c(n);
    for (int& x : c) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : baseCount(c, queries)) cout << x << '\n';
    return 0;
}
