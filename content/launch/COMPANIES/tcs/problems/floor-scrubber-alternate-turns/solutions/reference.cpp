#include <bits/stdc++.h>
using namespace std;

// floor holds r strings. Return {cleaned, row, column}, numbered from 1.
vector<int> scrub(vector<string> floor) {
    int r = floor.size(), c = floor[0].size();
    int dy[4] = {0, 1, 0, -1}, dx[4] = {1, 0, -1, 0};
    int row = 0, col = 0, face = 0, side = 1, cleaned = 1;
    floor[0][0] = 'o';
    while (true) {
        int turns[3] = {0, side, 4 - side};
        int turn = -1, way = 0, y = 0, x = 0;
        for (int t : turns) {
            way = (face + t) % 4;
            y = row + dy[way];
            x = col + dx[way];
            if (y >= 0 && y < r && x >= 0 && x < c && floor[y][x] == '.') {
                turn = t;
                break;
            }
        }
        if (turn < 0) break;
        if (turn) side = 4 - turn;
        row = y;
        col = x;
        face = way;
        cleaned++;
        floor[row][col] = 'o';  // viz: move
    }
    return {cleaned, row + 1, col + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> floor(r);
    for (auto& line : floor) cin >> line;
    vector<int> answer = scrub(floor);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
