#include <bits/stdc++.h>
using namespace std;

// r[i], c[j]: tallest stack of row i and column j. Return the grid of heights, or {} if there is no model.
vector<vector<int>> buildModel(const vector<int>& r, const vector<int>& c, long long V) {
    int n = r.size(), m = c.size();
    if (*max_element(r.begin(), r.end()) != *max_element(c.begin(), c.end())) return {};
    vector<int> rows(n), cols(m);
    iota(rows.begin(), rows.end(), 0);
    iota(cols.begin(), cols.end(), 0);
    stable_sort(rows.begin(), rows.end(), [&](int x, int y) { return r[x] > r[y]; });
    stable_sort(cols.begin(), cols.end(), [&](int x, int y) { return c[x] > c[y]; });
    vector<vector<int>> grid(n, vector<int>(m, 0));
    long long low = 0, high = 0;
    for (int i = 0, j = 0; i < n || j < m;) {
        int needRow = i < n ? r[rows[i]] : -1;
        int needCol = j < m ? c[cols[j]] : -1;
        int h = std::max(needRow, needCol);
        int a = needRow == h ? rows[i] : rows[0];
        int b = needCol == h ? cols[j] : cols[0];
        grid[a][b] = h;  // viz: peak
        low += h;
        if (needRow == h) i++;
        if (needCol == h) j++;
    }
    for (int x : r)
        for (int y : c) high += std::min(x, y);
    if (V < std::max(accumulate(r.begin(), r.end(), 0LL), accumulate(c.begin(), c.end(), 0LL)) || V > high) return {};
    long long extra = V - low;
    for (int a = 0; a < n; a++) {
        for (int b = 0; b < m; b++) {
            long long add = std::min<long long>(extra, std::min(r[a], c[b]) - grid[a][b]);
            grid[a][b] += (int)add;
            extra -= add;
        }
    }
    return grid;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        long long V;
        cin >> n >> m >> V;
        vector<int> r(n), c(m);
        for (int& x : r) cin >> x;
        for (int& x : c) cin >> x;
        vector<vector<int>> grid = buildModel(r, c, V);
        if (grid.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (auto& row : grid) {
            for (int b = 0; b < m; b++) cout << (b ? " " : "") << row[b];
            cout << '\n';
        }
    }
    return 0;
}
