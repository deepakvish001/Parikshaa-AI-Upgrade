#include <bits/stdc++.h>
using namespace std;

// crowd[i][j] is the square in row i, column j. Return the smallest total cost.
long long cheapestCarry(const vector<vector<int>>& crowd, int turn) {
    int m = crowd[0].size();
    const long long big = 1000000000000LL;
    vector<long long> down(m, big), right(m, big);
    for (size_t i = 0; i < crowd.size(); i++) {
        for (int j = 0; j < m; j++) {
            long long newDown = min(down[j], right[j] + turn);
            long long newRight = j > 0 ? min(right[j - 1], down[j - 1] + turn) : big;
            if (i == 0 && j == 0) newDown = newRight = 0;
            down[j] = newDown + crowd[i][j]; right[j] = newRight + crowd[i][j];  // viz: square
        }
    }
    return min(down[m - 1], right[m - 1]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, turn;
    cin >> n >> m >> turn;
    vector<vector<int>> crowd(n, vector<int>(m));
    for (auto& row : crowd)
        for (int& x : row) cin >> x;
    cout << cheapestCarry(crowd, turn) << '\n';
    return 0;
}
