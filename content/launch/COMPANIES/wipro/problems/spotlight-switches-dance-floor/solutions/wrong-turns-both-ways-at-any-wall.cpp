#include <bits/stdc++.h>
using namespace std;

// floor holds r strings of 0 and 1. Return {lampsOn, row, column}.
array<int, 3> spotWalk(int r, int c, const vector<string>& floor, int sr, int sc, const string& way, int t) {
    vector<vector<int>> lamp(r, vector<int>(c, 0));
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) lamp[i][j] = floor[i][j] - '0';
    int row = sr - 1, col = sc - 1;
    int down = way[0] == 'S' ? 1 : -1;
    int right = way[1] == 'E' ? 1 : -1;
    for (int move = 0; move < t; move++) {
        if (row + down < 0 || row + down >= r || col + right < 0 || col + right >= c) {
            down = -down;
            right = -right;
            if (row + down < 0 || row + down >= r) down = -down;
            if (col + right < 0 || col + right >= c) right = -right;
        }
        row += down;
        col += right;
        lamp[row][col] = 1 - lamp[row][col];  // viz: move
    }
    int on = 0;
    for (const auto& line : lamp)
        for (int x : line) on += x;
    return {on, row + 1, col + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, t, sr, sc;
    string way;
    cin >> r >> c >> t >> sr >> sc >> way;
    vector<string> floor(r);
    for (auto& line : floor) cin >> line;
    auto answer = spotWalk(r, c, floor, sr, sc, way, t);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
