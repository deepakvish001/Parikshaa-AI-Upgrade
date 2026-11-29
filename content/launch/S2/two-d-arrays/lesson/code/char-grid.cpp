#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> g(n);                 // each row is a string of m characters
    for (int r = 0; r < n; r++) cin >> g[r];
    // '#' is a wall, '.' is free. Count free cells and the walls on the border.
    int freeCells = 0, borderWalls = 0;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < m; c++) {
            if (g[r][c] == '.') freeCells++;
            bool border = (r == 0 || r == n - 1 || c == 0 || c == m - 1);
            if (border && g[r][c] == '#') borderWalls++;
        }
    cout << "free " << freeCells << ", border walls " << borderWalls << '\n';
    return 0;
}
