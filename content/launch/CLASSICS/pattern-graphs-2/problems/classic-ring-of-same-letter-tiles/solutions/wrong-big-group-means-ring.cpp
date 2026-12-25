#include <bits/stdc++.h>
using namespace std;

static int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}
// grid holds rows of equal length. Return true if a ring exists.
bool hasRing(const vector<string>& grid) {
    int h = grid.size(), w = grid[0].size();
    vector<int> parent(h * w);
    iota(parent.begin(), parent.end(), 0);
    for (int r = 0; r < h; r++) {
        for (int c = 0; c < w; c++) {
            int a = r * w + c;
            for (int side = 0; side < 2; side++) {
                int x = r + side, y = c + 1 - side;
                if (x >= h || y >= w || grid[x][y] != grid[r][c]) continue;
                int b = x * w + y;
                int ra = root(parent, a), rb = root(parent, b);  // viz: join
                if (ra != rb) parent[ra] = rb;
            }
        }
    }
    vector<int> many(h * w, 0);
    for (int i = 0; i < h * w; i++)
        if (++many[root(parent, i)] >= 4) return true;
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<string> grid(h);
    for (auto& row : grid) cin >> row;
    cout << (hasRing(grid) ? "YES" : "NO") << '\n';
    return 0;
}
