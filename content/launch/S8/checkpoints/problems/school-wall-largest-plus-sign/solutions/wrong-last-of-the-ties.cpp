#include <bits/stdc++.h>
using namespace std;

// wall[i] is row i. Return {tiles, row, column}, rows and columns from 1.
array<int, 3> biggestPlus(const vector<string>& wall) {
    int r = wall.size(), c = wall[0].size();
    vector<vector<int>> size(r, vector<int>(c, 0));
    for (int i = 0; i < r; i++) {
        int run = 0;
        for (int j = 0; j < c; j++) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            size[i][j] = run;
        }
        run = 0;
        for (int j = c - 1; j >= 0; j--) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            size[i][j] = min(size[i][j], run);
        }
    }
    for (int j = 0; j < c; j++) {
        int run = 0;
        for (int i = 0; i < r; i++) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            size[i][j] = min(size[i][j], run);
        }
        run = 0;
        for (int i = r - 1; i >= 0; i--) {
            run = wall[i][j] == '.' ? run + 1 : 0;
            size[i][j] = min(size[i][j], run);
        }
    }
    int best = 0, row = 0, col = 0;
    for (int i = 0; i < r; i++) {
        int at = max_element(size[i].begin(), size[i].end()) - size[i].begin();
        if (size[i][at] >= best && size[i][at] > 0) {  // viz: row
            best = size[i][at];
            row = i + 1;
            col = at + 1;
        }
    }
    return {best ? 4 * best - 3 : 0, row, col};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> wall(r);
    for (auto& line : wall) cin >> line;
    auto a = biggestPlus(wall);
    cout << a[0] << ' ' << a[1] << ' ' << a[2] << '\n';
    return 0;
}
