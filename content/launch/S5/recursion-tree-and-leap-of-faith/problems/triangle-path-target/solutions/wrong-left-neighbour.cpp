#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> tri;
int lastRow;

// Wrong: it draws the lower-left neighbour as column col - 1 and the lower-right as col,
// like in a centred picture. Column -1 does not exist, so it patched the crash with a check,
// but now it walks the wrong cells: only the left edge of the triangle is ever reached.
long long ways(int row, int col, int need) {
    if (col < 0) return 0;
    int leftOver = need - tri[row][col];
    if (row == lastRow) return leftOver == 0 ? 1 : 0;
    return ways(row + 1, col - 1, leftOver) + ways(row + 1, col, leftOver);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int r, s;
        cin >> r >> s;
        tri.assign(r, vector<int>());
        for (int i = 0; i < r; i++) {
            tri[i].resize(i + 1);
            for (int j = 0; j <= i; j++) cin >> tri[i][j];
        }
        lastRow = r - 1;
        out += to_string(ways(0, 0, s));
        out += '\n';
    }
    cout << out;
    return 0;
}
