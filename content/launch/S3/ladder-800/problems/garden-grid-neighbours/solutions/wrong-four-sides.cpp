#include <bits/stdc++.h>
using namespace std;

// Looks only at the 4 side neighbours (up, down, left, right) and forgets the 4 diagonal
// pots, so a pot that is beaten only by a diagonal neighbour is counted as sunny.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int di[4] = {-1, 1, 0, 0};
    const int dj[4] = {0, 0, -1, 1};
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<string> g(n);
        for (auto &row : g) cin >> row;
        int count = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                bool ok = true;
                for (int d = 0; d < 4; d++) {
                    int r = i + di[d], c = j + dj[d];
                    if (r < 0 || r >= n || c < 0 || c >= m) continue;
                    if (g[r][c] >= g[i][j]) ok = false;
                }
                if (ok) count++;
            }
        out += to_string(count) + "\n";
    }
    cout << out;
    return 0;
}
