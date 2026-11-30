#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;                           // a square n x n board
    vector<vector<int>> g(n, vector<int>(n));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) cin >> g[r][c];
    long long mainDiag = 0, otherDiag = 0;
    for (int i = 0; i < n; i++) {
        mainDiag += g[i][i];            // top-left to bottom-right: r == c
        otherDiag += g[i][n - 1 - i];   // top-right to bottom-left: r + c == n - 1
    }
    cout << mainDiag << ' ' << otherDiag << '\n';
    return 0;
}
