#include <bits/stdc++.h>
using namespace std;

vector<string> board;
int asked = 0;

// the colour of the bead in row r, column c
char ask(int r, int c) {
    if (asked == 3 * (int)board.size() + 10) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    asked++;
    return board[r - 1][c - 1];
}


// Return {r, c, t}. Call ask(r, c) at most 3n + 10 times.
array<int, 3> findTriangle(int n) {
    // TODO: your code here
    return {0, 0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    board.resize(n);
    for (auto& row : board) cin >> row;
    auto [r, c, t] = findTriangle(n);
    cout << r << ' ' << c << ' ' << t << '\n';
    return 0;
}
