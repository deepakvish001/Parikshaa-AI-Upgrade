#include <bits/stdc++.h>
using namespace std;

// grid has h strings of length w. Return the fewest cells rolled, or -1.
int fewestRoll(int h, int w, const vector<string>& grid, int sr, int sc, int tr, int tc) {
    vector<vector<int>> dist(h, vector<int>(w, -1));
    priority_queue<array<int, 3>, vector<array<int, 3>>, greater<array<int, 3>>> heap;
    dist[sr][sc] = 0;
    heap.push({0, sr, sc});
    const int rowStep[4] = {-1, 1, 0, 0};
    const int colStep[4] = {0, 0, -1, 1};
    while (!heap.empty()) {
        auto [d, r, c] = heap.top();
        heap.pop();
        if (d > dist[r][c]) continue;
        if (r == tr && c == tc) return d;
        for (int k = 0; k < 4; k++) {
            int nr = r, nc = c, nd = d;
            while (true) {
                int ar = nr + rowStep[k], ac = nc + colStep[k];
                if (ar < 0 || ar >= h || ac < 0 || ac >= w || grid[ar][ac] != '.') break;
                nr = ar;
                nc = ac;
                nd++;
            }
            if (dist[nr][nc] == -1 || nd < dist[nr][nc]) {
                dist[nr][nc] = nd;  // viz: reach
                heap.push({nd, nr, nc});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<string> grid(h);
    for (auto& row : grid) cin >> row;
    int sr, sc, tr, tc;
    cin >> sr >> sc >> tr >> tc;
    cout << fewestRoll(h, w, grid, sr, sc, tr, tc) << '\n';
    return 0;
}
