#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<string>> g(n, vector<string>(n));
    for (auto &row : g)
        for (auto &x : row) cin >> x;
    // Each row becomes 1 key: its codes joined with a space. The space keeps "1 12" and "11 2" apart.
    unordered_map<string, int> rows;
    rows.reserve(2 * n);
    for (int r = 0; r < n; r++) {
        string key;
        for (int c = 0; c < n; c++) { key += g[r][c]; key += ' '; }
        rows[key]++;  // viz: row
    }
    // Each column, read top to bottom, is built the same way; it pairs with every equal row.
    long long pairs = 0;
    for (int c = 0; c < n; c++) {
        string key;
        for (int r = 0; r < n; r++) { key += g[r][c]; key += ' '; }
        auto it = rows.find(key);
        int found = (it == rows.end()) ? 0 : it->second;
        pairs += found;  // viz: col
    }
    cout << pairs << "\n";
    return 0;
}
