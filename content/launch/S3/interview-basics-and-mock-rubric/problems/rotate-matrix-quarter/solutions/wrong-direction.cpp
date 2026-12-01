#include <bits/stdc++.h>
using namespace std;

// Bug: mixes up the directions and treats L as the clockwise turn. Any net turn of
// 1 or 3 then comes out mirrored: on sample 1 (R on ABC / DEF) it prints CF, BE, AD.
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
    int turn = 0;
    for (char c : cmds) turn = (turn + (c == 'L' ? 1 : 3)) % 4;
    for (int t = 0; t < turn; t++) g = rotateRight(g);
    string out;
    for (auto& row : g) out += row + "\n";
    cout << out;
    return 0;
}
