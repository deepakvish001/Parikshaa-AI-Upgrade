#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every stall it scans its whole lane and its whole column again.
// That is n * m * (n + m) steps: 10^5 * 10^5 = 10^10 for 1 lane of 10^5 stalls.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (auto& row : g)
        for (auto& v : row) cin >> v;
    string out;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) {
            bool lowestInLane = true, highestInColumn = true;
            for (int k = 0; k < m; k++)
                if (g[i][k] < g[i][j]) lowestInLane = false;
            for (int k = 0; k < n; k++)
                if (g[k][j] > g[i][j]) highestInColumn = false;
            if (lowestInLane && highestInColumn)
                out += to_string(i + 1) + " " + to_string(j + 1) + "\n";
        }
    if (out.empty()) out = "NONE\n";
    cout << out;
    return 0;
}
