#include <bits/stdc++.h>
using namespace std;

// rows holds n strings of . # S E. Return the fewest steps, or -1.
int shortestSneak(const vector<string>& rows, int k) {
    int n = rows.size(), m = rows[0].size(), wide = k + 1;
    string cells;
    for (const string& row : rows) cells += row;
    vector<int> dist(n * m * wide, -1), line_ = {(int)cells.find('S') * wide};
    dist[line_[0]] = 0;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (size_t head = 0; head < line_.size(); head++) {
        int state = line_[head], v = state / wide, used = state % wide;
        if (cells[v] == 'E') return dist[state];
        for (int d = 0; d < 4; d++) {
            int a = v / m + dr[d], b = v % m + dc[d];
            if (a < 0 || a >= n || b < 0 || b >= m) continue;
            int u = a * m + b;
            bool wall = cells[u] == '#';
            if (wall && (cells[v] == '#' || used == k)) continue;
            int nxt = u * wide + used + wall;
            if (dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;  // viz: move
                line_.push_back(nxt);
            }
        }
    }
    return -1;
}

int main() {
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    cout << shortestSneak(rows, k) << '\n';
    return 0;
}
