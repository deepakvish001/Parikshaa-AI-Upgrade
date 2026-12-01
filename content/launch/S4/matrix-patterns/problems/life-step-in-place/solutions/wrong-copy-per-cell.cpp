#include <bits/stdc++.h>
using namespace std;

// Knows it must read tonight's lamps, not tomorrow's, but takes a fresh copy of the whole
// village before every single house instead of once per night: O((n * m)^2) per night.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, t;
    cin >> n >> m >> t;
    vector<string> g(n);
    for (auto &row : g) cin >> row;
    for (int night = 0; night < t; night++) {
        vector<string> tonight = g;   // the lamps as they were at the start of the night
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                vector<string> old = tonight;   // the slow part: a full copy per house
                int lit = 0;
                for (int a = max(0, i - 1); a <= min(n - 1, i + 1); a++)
                    for (int b = max(0, j - 1); b <= min(m - 1, j + 1); b++)
                        if ((a != i || b != j) && old[a][b] == '1') lit++;
                bool on = old[i][j] == '1' ? (lit >= 2 && lit <= 4) : (lit == 3);
                g[i][j] = on ? '1' : '0';
            }
    }
    string out;
    for (auto &row : g) out += row + '\n';
    cout << out;
    return 0;
}
