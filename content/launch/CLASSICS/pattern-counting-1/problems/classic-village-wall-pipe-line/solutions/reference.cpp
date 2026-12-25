#include <bits/stdc++.h>
using namespace std;

// rows[r] holds the widths of row r from left to right.
int fewestCut(const vector<vector<int>>& rows) {
    unordered_map<int, int> joints;
    int best = 0;
    for (const auto& row : rows) {
        int x = 0;
        for (size_t i = 0; i + 1 < row.size(); i++) {
            x += row[i];
            int now = ++joints[x];  // viz: joint
            if (now > best) best = now;
        }
    }
    return (int)rows.size() - best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<vector<int>> rows(m);
    for (auto& row : rows) {
        int k;
        cin >> k;
        row.resize(k);
        for (int& width : row) cin >> width;
    }
    cout << fewestCut(rows) << '\n';
    return 0;
}
