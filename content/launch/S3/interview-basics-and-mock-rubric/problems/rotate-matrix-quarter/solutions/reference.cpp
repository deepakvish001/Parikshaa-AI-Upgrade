#include <bits/stdc++.h>
using namespace std;

// Count the net turn modulo 4, then do at most 3 quarter turns clockwise.
// A clockwise turn of an n x m grid gives an m x n grid: res[i][j] = g[n - 1 - j][i].
vector<string> rotateRight(const vector<string>& g) {
    int n = g.size(), m = g[0].size();
    vector<string> res(m, string(n, ' '));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) res[i][j] = g[n - 1 - j][i];
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<string> g(n);
    for (auto& row : g) cin >> row;
    string cmds;
    cin >> cmds;
    // L is -1, and -1 = 3 (mod 4): adding 3 keeps turn from going negative.
    int turn = 0;
    for (int k = 0; k < q; k++) {
        char c = cmds[k];
        turn = (turn + (c == 'R' ? 1 : 3)) % 4;                               // viz: cmd
    }
    for (int t = 0; t < turn; t++) {
        g = rotateRight(g);
        size_t rows = g.size();                                                // viz: turn
        (void)rows;
    }
    string out;
    for (auto& row : g) {
        out += row;
        out += '\n';
    }
    cout << out;                                                               // viz: answer
    return 0;
}
