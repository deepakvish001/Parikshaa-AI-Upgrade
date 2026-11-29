#include <bits/stdc++.h>
using namespace std;

// mainSum walks g[i][i]; otherSum walks g[i][n - 1 - i]. The sums need 64 bits.
long long diagonalDifference(const vector<vector<int>>& g) {
    int n = g.size();
    long long mainSum = 0;
    long long otherSum = 0;
    for (int i = 0; i < n; i++) {
        mainSum += g[i][i];  // viz: main
        otherSum += g[i][n - 1 - i];  // viz: other
    }
    return llabs(mainSum - otherSum);  // viz: answer
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<int>> g(n, vector<int>(n));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) cin >> g[r][c];
    cout << diagonalDifference(g) << '\n';
    return 0;
}
