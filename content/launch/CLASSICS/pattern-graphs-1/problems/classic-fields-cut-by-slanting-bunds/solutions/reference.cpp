#include <bits/stdc++.h>
using namespace std;

int countPieces(const vector<string>& grid) {
    int n = grid.size();
    vector<int> parent(4 * n * n);
    for (int i = 0; i < 4 * n * n; i++) parent[i] = i;
    int pieces = 4 * n * n;
    auto root = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    auto join = [&](int a, int b) {
        a = root(a);
        b = root(b);
        if (a != b) {
            parent[a] = b;
            pieces--;
        }
    };
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            int base = 4 * (r * n + c);
            int top = base, right = base + 1, bottom = base + 2, left = base + 3;
            char mark = grid[r][c];
            if (mark != '\\') {
                join(top, left);
                join(right, bottom);
            }
            if (mark != '/') {
                join(top, right);
                join(bottom, left);
            }
            if (c + 1 < n) join(right, base + 4 + 3);
            if (r + 1 < n) join(bottom, base + 4 * n);  // viz: plot
        }
    }
    return pieces;
}

int main() {
    int n;
    cin >> n;
    vector<string> grid(n);
    for (auto& row : grid) cin >> row;
    cout << countPieces(grid) << '\n';
    return 0;
}
