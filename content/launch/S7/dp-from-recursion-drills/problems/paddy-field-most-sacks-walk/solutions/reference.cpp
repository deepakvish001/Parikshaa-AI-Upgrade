#include <bits/stdc++.h>
using namespace std;

int mostSacks(int r, int c, const vector<vector<int>>& field) {
    vector<int> best(c, 0);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            int came = j == 0 ? best[j] : (best[j] > best[j - 1] ? best[j] : best[j - 1]);
            best[j] = came + field[i][j];  // viz: plot
        }
    }
    return best[c - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<vector<int>> field(r, vector<int>(c));
    for (auto& row : field)
        for (int& x : row) cin >> x;
    cout << mostSacks(r, c, field) << '\n';
    return 0;
}
