#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& v : row) cin >> v;
    // Pass 1: the lowest rent of every lane (row).
    vector<int> rowMin(n);
    for (int i = 0; i < n; i++) {
        int best = g[i][0];
        for (int j = 1; j < m; j++) best = min(best, g[i][j]);
        rowMin[i] = best;   // viz: rowmin
    }
    // Pass 2: the highest rent of every column.
    vector<int> colMax(m);
    for (int j = 0; j < m; j++) {
        int best = g[0][j];
        for (int i = 1; i < n; i++) best = max(best, g[i][j]);
        colMax[j] = best;   // viz: colmax
    }
    // Pass 3: a stall is fair when its rent is both its lane's minimum and its column's maximum.
    string out;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (g[i][j] == rowMin[i] && g[i][j] == colMax[j])
                out += to_string(i + 1) + " " + to_string(j + 1) + "\n";   // viz: found
    if (out.empty()) out = "NONE\n";
    cout << out;
    return 0;
}
