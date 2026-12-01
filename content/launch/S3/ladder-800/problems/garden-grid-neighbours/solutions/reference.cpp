#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int di[8] = {-1, -1, -1, 0, 0, 1, 1, 1};
    const int dj[8] = {-1, 0, 1, -1, 1, -1, 0, 1};
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<string> g(n);
        for (auto &row : g) cin >> row;
        int count = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                bool ok = true;
                for (int d = 0; d < 8; d++) {
                    int r = i + di[d], c = j + dj[d];
                    // g[-1] would be undefined behaviour in C++: check before reading.
                    if (r < 0 || r >= n || c < 0 || c >= m) continue;
                    if (g[r][c] >= g[i][j]) ok = false;
                }
                if (ok) count++;                                               // viz: cell
            }
        }
        out += to_string(count) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
