#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return one number per query.
vector<int> mostPoles(const vector<int>& a, const vector<pair<int, int>>& queries) {
    int n = a.size();
    vector<vector<int>> table(1, a);
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& prev = table.back();
        vector<int> row;
        for (int i = 0; i + half < (int)prev.size(); i++) row.push_back(std::max(prev[i], prev[i + half]));
        table.push_back(row);
    }
    vector<int> out;
    for (auto [l, r] : queries) {
        int low = 0, high = r - l + 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            int end = r - mid + 1;
            int k = __lg(end - l + 1);
            if (std::max(table[k][l - 1], table[k][end - (1 << k)]) >= mid) low = mid;
            else high = mid - 1;
        }
        out.push_back(low);  // viz: ans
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
    for (int x : mostPoles(a, queries)) cout << x << '\n';
    return 0;
}
