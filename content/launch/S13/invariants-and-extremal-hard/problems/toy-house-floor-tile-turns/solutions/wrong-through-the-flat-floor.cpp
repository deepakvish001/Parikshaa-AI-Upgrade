#include <bits/stdc++.h>
using namespace std;

// now and want hold R strings, w has R-1 rows of C-1 costs. Return the smallest cost.
long long cheapestTurns(int R, int C, const vector<string>& now, const vector<string>& want,
                        const vector<vector<int>>& w) {
    long long total = 0;
    for (int i = 0; i + 1 < R; i++) {
        int one = 0, two = 0, sign = 1;
        for (int j = 0; j + 1 < C; j++) {
            one += sign * (now[i][j] == 'U');
            two += sign * (want[i][j] == 'U');
            sign = -sign;
            total += (long long)w[i][j] * (abs(one) + abs(two));
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C;
    cin >> R >> C;
    vector<string> now(R), want(R);
    for (auto& row : now) cin >> row;
    for (auto& row : want) cin >> row;
    vector<vector<int>> w(R - 1, vector<int>(C - 1));
    for (auto& row : w) for (int& x : row) cin >> x;
    cout << cheapestTurns(R, C, now, want, w) << '\n';
    return 0;
}
