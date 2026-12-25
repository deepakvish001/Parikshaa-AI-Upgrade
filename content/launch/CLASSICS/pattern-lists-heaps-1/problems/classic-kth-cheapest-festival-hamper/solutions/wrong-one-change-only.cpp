#include <bits/stdc++.h>
using namespace std;

// prices: r sorted rows of equal length. Return the k-th smallest total, one value from every row.
int kthHamper(const vector<vector<int>>& prices, int k) {
    int base = 0;
    vector<int> extra(1, 0);
    for (const vector<int>& row : prices) {
        base += row[0];
        for (int j = 1; j < (int)row.size(); j++) extra.push_back(row[j] - row[0]);
    }
    sort(extra.begin(), extra.end());
    if (k <= (int)extra.size()) return base + extra[k - 1];
    vector<int> totals(1, 0);
    for (const vector<int>& row : prices) {
        typedef tuple<int, int, int> Item;  // value, kept total, place in the row
        priority_queue<Item, vector<Item>, greater<Item>> heap;
        for (int i = 0; i < (int)totals.size(); i++) heap.emplace(totals[i] + row[0], i, 0);
        vector<int> merged;
        while (!heap.empty() && (int)merged.size() < k) {
            auto [value, i, j] = heap.top();
            heap.pop();
            merged.push_back(value);  // viz: keep
            if (j + 1 < (int)row.size()) heap.emplace(totals[i] + row[j + 1], i, j + 1);
        }
        totals = merged;
    }
    return totals[k - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, k;
    cin >> r >> c >> k;
    vector<vector<int>> prices(r, vector<int>(c));
    for (auto& row : prices)
        for (int& v : row) cin >> v;
    cout << kthHamper(prices, k) << '\n';
    return 0;
}
