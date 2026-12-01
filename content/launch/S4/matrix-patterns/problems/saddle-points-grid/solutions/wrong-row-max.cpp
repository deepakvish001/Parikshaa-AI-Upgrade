#include <bits/stdc++.h>
using namespace std;

// Bug: compares each stall with the maximum of its lane instead of the minimum. "Highest in its
// lane and highest in its column" is true for the single dearest stall of the whole grid, so
// this always prints that stall and never prints NONE.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& v : row) cin >> v;
    vector<int> rowMax(n, INT_MIN), colMax(m, INT_MIN);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            rowMax[i] = max(rowMax[i], g[i][j]);
            colMax[j] = max(colMax[j], g[i][j]);
        }
    string out;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++)
            if (g[i][j] == rowMax[i] && g[i][j] == colMax[j])
                out += to_string(i + 1) + " " + to_string(j + 1) + "\n";
    if (out.empty()) out = "NONE\n";
    cout << out;
    return 0;
}
