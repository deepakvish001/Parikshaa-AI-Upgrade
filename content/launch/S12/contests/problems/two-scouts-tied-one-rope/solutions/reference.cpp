#include <bits/stdc++.h>
using namespace std;

// grid is a list of strings; the four cells are {row, col} from 0. Return the fewest steps or -1.
int fewestSteps(const vector<string>& grid, int rope, pair<int, int> asha, pair<int, int> bilal, pair<int, int> flagA, pair<int, int> flagB) {
    int rows = grid.size(), cols = grid[0].size();
    int wide = cols + 2, cells = (rows + 2) * wide;
    vector<char> open(cells, 0);
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) open[(r + 1) * wide + c + 1] = grid[r][c] == '.';
    auto cell = [&](pair<int, int> p) { return (p.first + 1) * wide + p.second + 1; };
    int start = cell(asha) * cells + cell(bilal);
    int goal = cell(flagA) * cells + cell(flagB);
    vector<char> seen(cells * cells, 0);
    seen[start] = 1;
    vector<int> layer = {start}, following;
    int steps = 0;
    int moves[4] = {1, -1, wide, -wide};
    while (!layer.empty()) {
        if (seen[goal]) return steps;
        following.clear();
        for (int state : layer) {
            int a = state / cells, b = state % cells;
            for (int d : moves)
                for (int who = 0; who < 2; who++) {
                    int u = who == 0 ? a + d : a, v = who == 0 ? b : b + d;
                    if (!open[u] || !open[v] || u == v) continue;
                    if (abs(u / wide - v / wide) + abs(u % wide - v % wide) > rope) continue;
                    int key = u * cells + v;
                    if (!seen[key]) {
                        seen[key] = 1;
                        following.push_back(key);
                    }
                }
        }
        layer.swap(following);
        steps++;  // viz: layer
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols, rope;
    cin >> rows >> cols >> rope;
    pair<int, int> p[4];
    for (int i = 0; i < 4; i++) {
        cin >> p[i].first >> p[i].second;
        p[i].first--;
        p[i].second--;
    }
    vector<string> grid(rows);
    for (string& line : grid) cin >> line;
    cout << fewestSteps(grid, rope, p[0], p[1], p[2], p[3]) << '\n';
    return 0;
}
