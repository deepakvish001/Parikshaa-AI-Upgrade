#include <bits/stdc++.h>
using namespace std;

// record and crop are rows of '0' and '1'. Return the number of clean patches.
int countInside(const vector<string>& record, const vector<string>& crop) {
    int rows = crop.size(), cols = crop[0].size();
    vector<vector<char>> seen(rows, vector<char>(cols, 0));
    int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    int total = 0;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (crop[i][j] != '1' || seen[i][j]) continue;
            seen[i][j] = 1;
            vector<pair<int, int>> todo = {{i, j}};
            int clean = 1;
            while (!todo.empty()) {
                auto [r, c] = todo.back();  // viz: take
                todo.pop_back();
                if (record[r][c] == '0') clean = 0;
                for (int d = 0; d < 4; d++) {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && crop[nr][nc] == '1' && !seen[nr][nc]) {
                        seen[nr][nc] = 1;
                        todo.push_back({nr, nc});
                    }
                }
            }
            total += clean;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols;
    cin >> rows >> cols;
    vector<string> record(rows), crop(rows);
    for (auto& line : record) cin >> line;
    for (auto& line : crop) cin >> line;
    cout << countInside(record, crop) << '\n';
    return 0;
}
