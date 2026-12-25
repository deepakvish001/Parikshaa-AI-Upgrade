#include <bits/stdc++.h>
using namespace std;

// Fill out with r strings; return false when there is no way.
bool layTiles(int r, int c, int r1, int c1, int r2, int c2, vector<string>& out) {
    int total = r * c;
    int one = (r1 - 1) * c + c1 - 1, two = (r2 - 1) * c + c2 - 1;
    vector<int> path;
    path.reserve(total);
    if (r == 1 || c == 1) {
        for (int i = 0; i < total; i++) path.push_back(i);
        int low = min(one, two), high = one + two - low;
        if (low % 2 || (high - low - 1) % 2 || (total - 1 - high) % 2) return false;
    } else {
        if (total % 2 || (r1 + c1 + r2 + c2) % 2 == 0) return false;
        bool flip = r % 2 == 1;
        int a = flip ? c : r, b = flip ? r : c;
        auto add = [&](int i, int j) { path.push_back(flip ? j * c + i : i * c + j); };
        for (int j = 0; j < b; j++) add(0, j);
        for (int i = 1; i < a; i++)
            for (int k = 1; k < b; k++) add(i, i % 2 ? b - k : k);
        for (int i = a - 1; i > 0; i--) add(i, 0);
        int cut = find_if(path.begin(), path.end(), [&](int v) { return v == min(one, two); }) - path.begin() + 1;
        rotate(path.begin(), path.begin() + cut, path.end());
    }
    string board(total, '*');
    int half = -1;
    for (int cell : path) {
        if (cell == one || cell == two) continue;
        if (half < 0) {
            half = cell;  // viz: open
            continue;
        }
        int d = cell - half;
        if (d == 1 && c > 1) board[half] = 'R', board[cell] = 'L';
        else if (d == -1 && c > 1) board[half] = 'L', board[cell] = 'R';
        else if (d > 0) board[half] = 'D', board[cell] = 'U';
        else board[half] = 'U', board[cell] = 'D';
        half = -1;  // viz: tile
    }
    for (int i = 0; i < r; i++) out.push_back(board.substr((size_t)i * c, c));
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, r1, c1, r2, c2;
    cin >> r >> c >> r1 >> c1 >> r2 >> c2;
    vector<string> out;
    if (!layTiles(r, c, r1, c1, r2, c2, out)) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    for (auto& row : out) cout << row << '\n';
    return 0;
}
