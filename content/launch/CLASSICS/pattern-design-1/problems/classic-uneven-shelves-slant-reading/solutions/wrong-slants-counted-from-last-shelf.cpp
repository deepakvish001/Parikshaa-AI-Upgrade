#include <bits/stdc++.h>
using namespace std;

// rows[i] is the list of numbers on shelf i. Return them in reading order.
vector<int> diagonalOrder(int n, const vector<vector<int>>& rows) {
    vector<vector<int>> slants;
    for (int i = n - 1; i >= 0; i--) {
        for (int j = 0; j < (int)rows[i].size(); j++) {
            if (i + j >= (int)slants.size()) slants.resize(i + j + 1);
            slants[i + j].push_back(rows[i][j]);  // viz: drop
        }
    }
    vector<int> order;
    int last = n + (int)rows[n - 1].size() - 1;
    for (int d = 0; d < last; d++) order.insert(order.end(), slants[d].begin(), slants[d].end());
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> rows(n);
    for (auto& row : rows) {
        int k;
        cin >> k;
        row.resize(k);
        for (int& x : row) cin >> x;
    }
    vector<int> order = diagonalOrder(n, rows);
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
