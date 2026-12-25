#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return one answer per query.
vector<int> largestSteps(const vector<int>& a, const vector<pair<int, int>>& queries) {
    int n = a.size();
    vector<vector<int>> table(1);
    for (int i = 0; i + 1 < n; i++) table[0].push_back(abs(a[i + 1] - a[i]));
    for (int half = 1; 2 * half <= n - 1; half *= 2) {
        const vector<int>& prev = table.back();
        vector<int> row;
        for (int i = 0; i + half < (int)prev.size(); i++) row.push_back(__gcd(prev[i], prev[i + half]));
        table.push_back(row);
    }
    vector<int> out;
    for (auto [l, r] : queries) {
        int ans = 0;
        if (l < r) {
            int k = __lg(r - l);
            ans = __gcd(table[k][l - 1], table[k][r - 1 - (1 << k)]);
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
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : largestSteps(a, queries)) cout << x << '\n';
    return 0;
}
