#include <bits/stdc++.h>
using namespace std;

// Bug: counts visits, not tiles. Every successful move adds 1, so a tile the robot
// walks over twice is counted twice. On sample 1 it prints 10 instead of 8.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, r, c;
    cin >> n >> m >> r >> c;
    r--, c--;
    vector<string> grid(n);
    for (auto& row : grid) cin >> row;
    string cmds;
    cin >> cmds;
    long long count = 1;
    for (char ch : cmds) {
        int nr = r, nc = c;
        if (ch == 'U') nr--;
        else if (ch == 'D') nr++;
        else if (ch == 'L') nc--;
        else nc++;
        if (0 <= nr && nr < n && 0 <= nc && nc < m && grid[nr][nc] == '.') {
            r = nr, c = nc;
            count++;
        }
    }
    cout << count << "\n" << r + 1 << " " << c + 1 << "\n";
    return 0;
}
