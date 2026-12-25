#include <bits/stdc++.h>
using namespace std;

const int ORDER[4] = {0, 1, 3, 2};

// which base line stands at each place, so that line `have` stands at `want`
vector<int> arrange(int size, int want, int have) {
    vector<int> line(size);
    int other = 0;
    for (int i = 0; i < size; i++) {
        line[i] = i ^ ((want ^ have) & 1);
        if (line[i] == have) other = i;
    }
    swap(line[want], line[other]);
    return line;
}

// r and c start at 1. Return the board as n rows of m numbers.
vector<vector<int>> magicBoard(int n, int m, int r, int c, int x) {
    vector<vector<int>> board(n, vector<int>(m));
    if (m % 4 != 0) {
        vector<vector<int>> turned = magicBoard(m, n, c, r, x);
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) board[i][j] = turned[j][i];
        return board;
    }
    int half = n * m / 2;
    bool big = x > half;
    int far = big ? x - half - 1 : half - x;
    int col = far % m;
    col = col - col % 4 + ORDER[col % 4];
    int row = far / m * 2 + (big ? col % 2 : 1 - col % 2);
    vector<int> rows(n);
    for (int i = 0; i < n; i++) rows[i] = i;
    swap(rows[r - 1], rows[row]);
    vector<int> cols = arrange(m, c - 1, col);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            int a = rows[i], b = cols[j];
            far = a / 2 * m + b - b % 4 + ORDER[b % 4];
            board[i][j] = (a + b) % 2 == 0 ? half + far + 1 : half - far;  // viz: cell
        }
    }
    return board;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, r, c, x;
    cin >> n >> m >> r >> c >> x;
    string out;
    for (auto& row : magicBoard(n, m, r, c, x)) {
        for (int v : row) out += to_string(v) + " ";
        out.back() = '\n';
    }
    cout << out;
    return 0;
}
