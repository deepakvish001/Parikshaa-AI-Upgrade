#include <bits/stdc++.h>
using namespace std;

vector<int> orderOf(int k, const vector<pair<int, int>>& rules) {
    vector<vector<int>> after(k + 1);
    vector<int> waiting(k + 1, 0), order;
    for (auto& [a, b] : rules) {
        after[a].push_back(b);
        waiting[b]++;
    }
    for (int x = 1; x <= k; x++)
        if (waiting[x] == 0) order.push_back(x);
    size_t head = 0;
    while (head < order.size()) {
        int u = order[head];  // viz: take
        head++;
        for (int v : after[u])
            if (--waiting[v] == 0) order.push_back(v);
    }
    return order;
}

// Return the k x k grid, or an empty vector if it is impossible.
vector<vector<int>> placeActors(int k, const vector<pair<int, int>>& above, const vector<pair<int, int>>& left) {
    vector<int> rows = orderOf(k, above), cols = orderOf(k, left);
    if ((int)rows.size() < k || (int)cols.size() < k) return {};
    vector<int> column(k + 1, 0), line(k + 1, 0);
    for (int u : cols)
        for (auto& [a, b] : left)
            if (a == u) column[b] = max(column[b], column[u] + 1);
    for (int u : rows)
        for (auto& [a, b] : above)
            if (a == u) line[b] = max(line[b], line[u] + 1);
    vector<vector<int>> grid(k, vector<int>(k, 0));
    for (int x = 1; x <= k; x++) grid[line[x]][column[x]] = x;
    return grid;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, r, c;
    cin >> k >> r >> c;
    vector<pair<int, int>> above(r), left(c);
    for (auto& [a, b] : above) cin >> a >> b;
    for (auto& [a, b] : left) cin >> a >> b;
    auto grid = placeActors(k, above, left);
    if (grid.empty()) {
        cout << -1 << '\n';
    } else {
        for (auto& line : grid)
            for (int j = 0; j < k; j++) cout << line[j] << (j + 1 < k ? ' ' : '\n');
    }
    return 0;
}
