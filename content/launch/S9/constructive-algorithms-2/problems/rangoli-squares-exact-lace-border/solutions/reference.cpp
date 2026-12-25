#include <bits/stdc++.h>
using namespace std;

// Return the squares as {row, column}, or an empty vector when it cannot be done.
vector<pair<int, int>> rangoliShape(int k, int p) {
    int half = p / 2;
    if (p % 2 == 1 || half > k + 1) return {};
    int rows = 1;
    while (rows < half && (long long)rows * (half - rows) < k) rows++;
    if (rows >= half) return {};
    int cols = half - rows;
    vector<pair<int, int>> cells;
    for (int c = 1; c <= cols; c++) cells.push_back({1, c});
    for (int r = 2; r <= rows; r++) cells.push_back({r, 1});
    int r = 2, c = 2;
    while ((int)cells.size() < k) {
        cells.push_back({r, c});  // viz: pour
        c++;
        if (c > cols) {
            r++;
            c = 2;
        }
    }
    return cells;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, p;
    cin >> k >> p;
    auto cells = rangoliShape(k, p);
    if (cells.empty()) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    for (auto& cell : cells) cout << cell.first << ' ' << cell.second << '\n';
    return 0;
}
