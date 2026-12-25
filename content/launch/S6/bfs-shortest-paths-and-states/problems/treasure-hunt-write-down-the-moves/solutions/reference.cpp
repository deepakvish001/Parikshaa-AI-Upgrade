#include <bits/stdc++.h>
using namespace std;

// grid holds the rows. Return the string of moves, or "-1".
string treasureMoves(const vector<string>& grid) {
    int r = grid.size(), c = grid[0].size();
    string flat;
    for (const string& row : grid) flat += row;
    int start = flat.find('S'), end = flat.find('T');
    vector<int> d(r * c, -1), order = {end};
    d[end] = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head], i = u / c, j = u % c;
        int to[4] = {i + 1 < r ? u + c : -1, i > 0 ? u - c : -1, j + 1 < c ? u + 1 : -1, j > 0 ? u - 1 : -1};
        for (int v : to) {
            if (v >= 0 && d[v] < 0 && flat[v] != '#') {
                d[v] = d[u] + 1;
                order.push_back(v);
            }
        }
    }
    if (d[start] < 0) return "-1";
    int at = start;
    string moves;
    while (at != end) {
        int i = at / c, j = at % c;
        int to[4] = {i + 1 < r ? at + c : -1, j > 0 ? at - 1 : -1, j + 1 < c ? at + 1 : -1, i > 0 ? at - c : -1};
        for (int k = 0; k < 4; k++) {
            int v = to[k];
            if (v >= 0 && d[v] == d[at] - 1) {
                moves += "DLRU"[k];  // viz: move
                at = v;
                break;
            }
        }
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c;
    cin >> r >> c;
    vector<string> grid(r);
    for (auto& row : grid) cin >> row;
    cout << treasureMoves(grid) << '\n';
    return 0;
}
