#include <bits/stdc++.h>
using namespace std;

// sweets[i][j] is the stall in row i, column j. Return {best total, walks modulo 10^9+7}.
pair<int, int> bestWalks(const vector<vector<int>>& sweets) {
    int m = sweets[0].size();
    vector<int> best(m, -1), ways(m, 0);
    for (size_t i = 0; i < sweets.size(); i++) {
        for (int j = 0; j < m; j++) {
            int top = best[j], number = ways[j];
            if (i == 0 && j == 0) {
                top = 0;
                number = 1;
            } else if (j > 0 && best[j - 1] > top) {
                top = best[j - 1];
                number = (number + ways[j - 1]) % 1000000007;
            } else if (j > 0 && best[j - 1] == top) {
                number = (number + ways[j - 1]) % 1000000007;
            }
            best[j] = top + sweets[i][j]; ways[j] = number;  // viz: stall
        }
    }
    return {best[m - 1], ways[m - 1]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> sweets(n, vector<int>(m));
    for (auto& row : sweets)
        for (int& x : row) cin >> x;
    auto [total, walks] = bestWalks(sweets);
    cout << total << ' ' << walks << '\n';
    return 0;
}
