#include <bits/stdc++.h>
using namespace std;

// The four moves in dictionary order of their letters: D < L < R < U.
const int DR[4] = {1, 0, 0, -1};
const int DC[4] = {0, -1, 1, 0};
const char LETTER[4] = {'D', 'L', 'R', 'U'};

int n;
vector<string> grid;
bool visited[7][7];

// The rat stands on (r, c); path holds the letters of the moves so far and every cell
// on the way is marked in visited. Add every way to reach the corner (n - 1, n - 1) to out.
void findPaths(int r, int c, string& path, vector<string>& out) {
    if (r == n - 1 && c == n - 1) {
        out.push_back(path);  // viz: found
        return;
    }
    for (int k = 0; k < 4; k++) {
        int nr = r + DR[k], nc = c + DC[k];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == '1' && !visited[nr][nc]) {
            visited[nr][nc] = true;
            path.push_back(LETTER[k]);  // viz: move
            findPaths(nr, nc, path, out);
            path.pop_back();
            visited[nr][nc] = false;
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
    string text;
    for (auto& p : out) {
        text += p;
        text += '\n';
    }
    text += to_string(out.size());
    text += '\n';
    cout << text;
    return 0;
}
