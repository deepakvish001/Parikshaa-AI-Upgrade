#include <bits/stdc++.h>
using namespace std;

// t[p][i]: minutes of member p for lot i+1. Return the smallest total, or -1.
long long cheapestShifts(const vector<vector<int>>& t, int k, int h) {
    int n = t[0].size();
    const long long big = 1000000000000000LL;
    if (k > n) return -1;
    vector<vector<long long>> total(3, vector<long long>(n + 1, 0)), end(3, vector<long long>(n + 1, big));
    for (int p = 0; p < 3; p++)
        for (int i = 0; i < n; i++) total[p][i + 1] = total[p][i] + t[p][i];
    for (int i = k; i <= n; i++) {
        int j = i - k;
        for (int p = 0; p < 3; p++) {
            long long fresh = total[p][i] - total[p][j];
            if (j > 0) fresh += h + std::min(end[(p + 1) % 3][j], end[(p + 2) % 3][j]);
            end[p][i] = std::min(end[p][i - 1] + t[p][i - 1], fresh);  // viz: shift
        }
    }
    long long best = std::min({end[0][n], end[1][n], end[2][n]});
    return best < big ? best : -1;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, h;
    cin >> n >> k >> h;
    vector<vector<int>> t(3, vector<int>(n));
    for (auto& row : t)
        for (int& x : row) cin >> x;
    cout << cheapestShifts(t, k, h) << '\n';
    return 0;
}
