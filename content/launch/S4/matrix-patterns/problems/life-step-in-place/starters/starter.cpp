#include <bits/stdc++.h>
using namespace std;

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
    // TODO: run t nights, updating g in place
    string out;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) out += char('0' + g[i][j]);
        out += '\n';
    }
    cout << out;
    return 0;
}
