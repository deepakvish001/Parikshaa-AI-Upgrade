#include <bits/stdc++.h>
using namespace std;

// Return the rows of the board after all the changes, top to bottom.
vector<string> finalBoard(const vector<string>& board, const vector<char>& kind, const vector<int>& x, const vector<int>& y) {
    vector<int> rows(board.size()), cols(board[0].size());
    iota(rows.begin(), rows.end(), 0);
    iota(cols.begin(), cols.end(), 0);
    bool rowsBack = false, colsBack = false, swapped = false;
    for (size_t k = 0; k < kind.size(); k++) {
        if (kind[k] == 'T') {
            rows.swap(cols);
            bool old = rowsBack;
            rowsBack = colsBack;
            colsBack = !old;
            swapped = !swapped;  // viz: turn
        } else {
            vector<int>& line = kind[k] == 'R' ? rows : cols;
            bool back = kind[k] == 'R' ? rowsBack : colsBack;
            int i = x[k] - 1, j = y[k] - 1;
            if (back) {
                i = (int)line.size() - 1 - i;
                j = (int)line.size() - 1 - j;
            }
            std::swap(line[i], line[j]);  // viz: swap
        }
    }
    if (rowsBack) reverse(rows.begin(), rows.end());
    if (colsBack) reverse(cols.begin(), cols.end());
    vector<string> answer(rows.size(), string(cols.size(), ' '));
    for (size_t i = 0; i < rows.size(); i++)
        for (size_t j = 0; j < cols.size(); j++) answer[i][j] = swapped ? board[cols[j]][rows[i]] : board[rows[i]][cols[j]];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, q;
    cin >> r >> c >> q;
    vector<string> board(r);
    for (string& row : board) cin >> row;
    vector<char> kind(q);
    vector<int> x(q, 0), y(q, 0);
    for (int k = 0; k < q; k++) {
        cin >> kind[k];
        if (kind[k] != 'T') cin >> x[k] >> y[k];
    }
    for (const string& row : finalBoard(board, kind, x, y)) cout << row << '\n';
    return 0;
}
