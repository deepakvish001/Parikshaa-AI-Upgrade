#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<string> hall(n);
    for (auto& row : hall) cin >> row;  // hall[i - 1][j - 1] is the seat in row i, column j
    // P[i][j] = the free seats in rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
    // At most 10^6 seats, so int is enough here.
    vector<vector<int>> P(n + 1, vector<int>(m + 1, 0));
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= m; j++) {
            int seat = hall[i - 1][j - 1] == '.' ? 1 : 0;  // count the free seats, not the taken ones
            P[i][j] = seat + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];  // viz: build
        }
    }
    string out;
    for (int k = 0; k < q; k++) {
        int r1, c1, r2, c2;
        cin >> r1 >> c1 >> r2 >> c2;
        // Everything up to (r2, c2), minus the rows before r1, minus the columns before c1,
        // plus the corner before both, which was taken away twice.
        int free = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];  // viz: query
        out += to_string(free);
        out += '\n';
    }
    cout << out;
    return 0;
}
