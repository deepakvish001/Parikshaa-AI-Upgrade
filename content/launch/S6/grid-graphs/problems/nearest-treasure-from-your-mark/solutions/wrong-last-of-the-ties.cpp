#include <bits/stdc++.h>
using namespace std;

// rows holds n strings of . # T @. Return {row, column, steps}.
array<int, 3> nearestTreasure(const vector<string>& rows) {
    int n = rows.size(), m = rows[0].size();
    string cells;
    for (const string& row : rows) cells += row;
    vector<int> dist(n * m, -1), line_ = {(int)cells.find('@')};
    dist[line_[0]] = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (size_t head = 0; head < line_.size(); head++) {
        int v = line_[head];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
            if (a >= 0 && a < n && b >= 0 && b < m && cells[u] != '#' && dist[u] < 0) {
                dist[u] = dist[v] + 1;  // viz: step
                line_.push_back(u);
            }
        }
    }
    int best = -1;
    for (int v = 0; v < n * m; v++)
        if (cells[v] == 'T' && dist[v] >= 0 && (best < 0 || dist[v] <= dist[best])) best = v;
    if (best < 0) return {-1, -1, -1};
    return {best / m + 1, best % m + 1, dist[best]};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    auto answer = nearestTreasure(rows);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
