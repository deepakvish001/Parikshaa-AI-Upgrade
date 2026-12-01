#include <bits/stdc++.h>
using namespace std;

// Adds up the whole 3 x 3 square around a house, the house itself included, so a lit
// house sees 1 neighbour too many.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<vector<int>> g(n, vector<int>(m));
    for (int i = 0; i < n; i++) {
        string row;
        cin >> row;
        for (int j = 0; j < m; j++) g[i][j] = row[j] - '0';
    }
    for (int night = 0; night < t; night++) {
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                int lit = 0;
                for (int a = max(0, i - 1); a <= min(n - 1, i + 1); a++)
                    for (int b = max(0, j - 1); b <= min(m - 1, j + 1); b++)
                        if (g[a][b] & 1) lit++;
                int now = (g[i][j] & 1) ? (lit >= 2 && lit <= 4) : (lit == 3);
                g[i][j] |= now << 1;
            }
        for (auto &r : g)
            for (int &x : r) x >>= 1;
    }
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) out += char('0' + g[i][j]);
        out += '\n';
    }
    cout << out;
    return 0;
}
