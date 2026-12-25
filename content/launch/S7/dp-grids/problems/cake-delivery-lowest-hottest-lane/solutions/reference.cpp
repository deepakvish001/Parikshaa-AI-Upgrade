#include <bits/stdc++.h>
using namespace std;

int coolestPeak(const vector<vector<int>>& temp) {
    int m = temp[0].size();
    vector<int> peak(m, 10000000);
    peak[0] = 0;
    for (const auto& row : temp) {
        for (int c = 0; c < m; c++) {
            int before = c > 0 ? std::min(peak[c], peak[c - 1]) : peak[0];
            peak[c] = std::max(row[c], before);  // viz: block
        }
    }
    return peak[m - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> temp(n, vector<int>(m));
    for (auto& row : temp)
        for (int& x : row) cin >> x;
    cout << coolestPeak(temp) << '\n';
    return 0;
}
