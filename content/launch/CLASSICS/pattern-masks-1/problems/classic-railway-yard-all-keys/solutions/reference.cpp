#include <bits/stdc++.h>
using namespace std;

// grid holds r strings of length c. Return the fewest steps, or -1.
int fewestSteps(const vector<string>& grid) {
    int width = grid[0].size() + 2;
    string cells(width, '#');
    for (const string& row : grid) cells += "#" + row + "#";
    cells += string(width, '#');
    int total = 0, start = 0;
    for (int i = 0; i < (int)cells.size(); i++) {
        if (cells[i] >= 'a' && cells[i] <= 'f') total++;
        if (cells[i] == '@') start = i;
    }
    int full = (1 << total) - 1;
    if (full == 0) return 0;
    vector<char> seen(cells.size() * 64, 0);
    seen[start * 64] = 1;
    vector<int> frontier = {start * 64};
    int steps = 0;
    const int moves[4] = {-1, 1, -width, width};
    while (!frontier.empty()) {
        steps++;
        vector<int> following;
        for (int state : frontier) {
            int pos = state / 64, keys = state % 64;
            for (int d : moves) {
                int p = pos + d;
                char ch = cells[p];
                if (ch == '#') continue;
                int have = keys;
                if (ch >= 'a' && ch <= 'f') have |= 1 << (ch - 'a');
                else if (ch >= 'A' && ch <= 'F' && !(keys >> (ch - 'A') & 1)) continue;
                if (seen[p * 64 + have]) continue;
                if (have == full) return steps;
                seen[p * 64 + have] = 1;
                following.push_back(p * 64 + have);
            }
        }
        frontier = following;  // viz: level
    }
    return -1;
}

int main() {
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << fewestSteps(grid) << '\n';
    return 0;
}
