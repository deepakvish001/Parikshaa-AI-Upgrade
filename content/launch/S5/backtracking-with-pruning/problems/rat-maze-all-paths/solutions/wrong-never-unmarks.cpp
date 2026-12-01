#include <bits/stdc++.h>
using namespace std;

const int DR[4] = {1, 0, 0, -1};
const int DC[4] = {0, -1, 1, 0};
const char LETTER[4] = {'D', 'L', 'R', 'U'};

int n;
vector<string> grid;
bool visited[7][7];

void findPaths(int r, int c, string& path, vector<string>& out) {
    if (r == n - 1 && c == n - 1) {
        out.push_back(path);
        return;
    }
    for (int k = 0; k < 4; k++) {
        int nr = r + DR[k], nc = c + DC[k];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == '1' && !visited[nr][nc]) {
            visited[nr][nc] = true;
            path.push_back(LETTER[k]);
            findPaths(nr, nc, path, out);
            path.pop_back();
            // Bug: the cell is never unmarked, so a cell used by one path (or by a dead end)
            // stays blocked for every later path.
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    grid.resize(n);
    for (auto& s : grid) cin >> s;
    vector<string> out;
    string path;
    if (grid[0][0] == '1') {
        visited[0][0] = true;
        findPaths(0, 0, path, out);
    }
    for (auto& p : out) cout << p << '\n';
    cout << out.size() << '\n';
    return 0;
}
