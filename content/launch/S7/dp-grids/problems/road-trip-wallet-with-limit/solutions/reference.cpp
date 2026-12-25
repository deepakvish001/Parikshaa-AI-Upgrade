#include <bits/stdc++.h>
using namespace std;

// change[i][j] is the change of money in town (i, j). Return the smallest start, or -1.
int startMoney(const vector<vector<int>>& change, int cap) {
    int n = change.size(), m = change[0].size();
    int closed = cap + 1;
    vector<int> need(m, closed);
    for (int i = n - 1; i >= 0; i--) {
        for (int j = m - 1; j >= 0; j--) {
            int after = min(need[j], j + 1 < m ? need[j + 1] : closed);
            if (i == n - 1 && j == m - 1) after = 0;
            int before = max(0, after - change[i][j]);
            need[j] = (after <= cap && before <= cap) ? before : closed;  // viz: town
        }
    }
    return need[0] <= cap ? need[0] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, cap;
    cin >> n >> m >> cap;
    vector<vector<int>> change(n, vector<int>(m));
    for (auto& row : change)
        for (int& x : row) cin >> x;
    cout << startMoney(change, cap) << '\n';
    return 0;
}
