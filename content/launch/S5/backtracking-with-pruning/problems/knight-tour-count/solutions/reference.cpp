#include <bits/stdc++.h>
using namespace std;

const int DR[8] = {-2, -2, -1, -1, 1, 1, 2, 2};
const int DC[8] = {-1, 1, -2, 2, -2, 2, -1, 1};

bool visited[6][6];                 // squares on the path (blocked squares count as visited)
int deg[6][6];                      // unvisited free squares one knight move away
vector<pair<int, int>> jumps[6][6]; // the free squares one knight move away
int dead = 0;                       // unvisited free squares with deg 0

void visit(int r, int c) {
    // Choose (r, c): mark it and tell its neighbours that one of their free neighbours is gone.
    visited[r][c] = true;
    if (deg[r][c] == 0) dead--;
    for (auto [nr, nc] : jumps[r][c]) {
        deg[nr][nc]--;
        if (deg[nr][nc] == 0 && !visited[nr][nc]) dead++;
    }
}

void unvisit(int r, int c) {
    // Unchoose (r, c): exactly undo visit(r, c), in reverse order.
    for (auto [nr, nc] : jumps[r][c]) {
        if (deg[nr][nc] == 0 && !visited[nr][nc]) dead--;
        deg[nr][nc]++;
    }
    if (deg[r][c] == 0) dead++;
    visited[r][c] = false;
}

// The knight stands on (r, c); left free squares are still unvisited.
// Return how many ways it can visit all of them, each exactly once.
long long countTours(int r, int c, int left) {
    if (left == 0) return 1;  // viz: base
    // Dead-square check: an unvisited square with no unvisited neighbour can only be
    // entered from (r, c) and never left, so it must be the very last square.
    if (left > 1 && dead > 0) return 0;  // viz: prune
    long long total = 0;
    for (auto [nr, nc] : jumps[r][c]) {
        if (!visited[nr][nc]) {
            visit(nr, nc);
            long long sub = countTours(nr, nc, left - 1);
            total += sub;  // viz: back
            unvisit(nr, nc);
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int rows, cols, sr, sc;
        cin >> rows >> cols >> sr >> sc;
        vector<string> grid(rows);
        for (auto& s : grid) cin >> s;
        int freeCount = 0;
        dead = 0;
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                visited[r][c] = grid[r][c] == '#';
                jumps[r][c].clear();
                if (grid[r][c] == '#') continue;
                freeCount++;
                for (int k = 0; k < 8; k++) {
                    int nr = r + DR[k], nc = c + DC[k];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == '.')
                        jumps[r][c].push_back({nr, nc});
                }
            }
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) {
                deg[r][c] = jumps[r][c].size();
                if (grid[r][c] == '.' && deg[r][c] == 0) dead++;
            }
        visit(sr, sc);
        cout << countTours(sr, sc, freeCount - 1) << '\n';
    }
    return 0;
}
