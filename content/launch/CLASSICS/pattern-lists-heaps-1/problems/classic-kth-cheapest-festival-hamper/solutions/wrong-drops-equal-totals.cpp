#include <bits/stdc++.h>
using namespace std;

// prices: r sorted rows of equal length. Return the k-th smallest total, one value from every row.
int kthHamper(const vector<vector<int>>& prices, int k) {
    vector<int> totals(1, 0);
    for (const vector<int>& row : prices) {
        typedef tuple<int, int, int> Item;  // value, kept total, place in the row
        priority_queue<Item, vector<Item>, greater<Item>> heap;
        for (int i = 0; i < (int)totals.size(); i++) heap.emplace(totals[i] + row[0], i, 0);
        vector<int> merged;
        while (!heap.empty() && (int)merged.size() < k) {
            auto [value, i, j] = heap.top();
            heap.pop();
            if (merged.empty() || merged.back() != value) merged.push_back(value);
            if (j + 1 < (int)row.size()) heap.emplace(totals[i] + row[j + 1], i, j + 1);
        }
        totals = merged;
    }
    return totals[min(k, (int)totals.size()) - 1];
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
